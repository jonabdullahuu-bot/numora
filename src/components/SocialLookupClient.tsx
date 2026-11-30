"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { initializePaddle, Paddle } from "@paddle/paddle-js";
import { COUNTRY_CODES, CountryOption } from "@/lib/countryCodes";
import IntelligenceDossier, {
  PassWallet,
  WALLET_STORAGE_KEY,
} from "@/components/IntelligenceDossier";
import { Search, ChevronDown, PhoneCall } from "@/components/NumoraIcons";

const SOCIAL_SCAN_STAGES = [
  "Validating international E.164 numbering plan...",
  "Scanning public LinkedIn, Facebook & X/Twitter indexes...",
  "Cross-referencing GitHub, Instagram & web handles...",
  "Evaluating carrier routing, VoIP & fraud risk signals...",
];

function CountryFlag({ iso, name }: { iso: string; name: string }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${iso.toLowerCase()}.png`}
      alt={`${name} flag`}
      className="w-5 h-3.5 rounded-[2px] object-cover shrink-0 border border-white/15"
      loading="lazy"
    />
  );
}

function buildInternationalNumber(dialCode: string, rawInput: string): string {
  const trimmed = rawInput.trim();
  if (trimmed.startsWith("+")) {
    return trimmed;
  }
  const primaryPrefix = dialCode.split("-")[0];
  const cleanedLocal = trimmed.replace(/^0+/, "");
  return `${primaryPrefix} ${cleanedLocal}`.trim();
}

export default function SocialLookupClient() {
  const [paddle, setPaddle] = useState<Paddle>();
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(COUNTRY_CODES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [scanStageIndex, setScanStageIndex] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);
  const [unlocked, setUnlocked] = useState(false);

  const [selectedPlan, setSelectedPlan] = useState<"single" | "pro">("pro");
  const [checkoutOpening, setCheckoutOpening] = useState<"single" | "pro" | null>(null);
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [paymentStatusMessage, setPaymentStatusMessage] = useState<string>("");
  const [wallet, setWallet] = useState<PassWallet | null>(null);

  const pickerRef = useRef<HTMLDivElement | null>(null);
  const activeTargetNumberRef = useRef<string>("");
  const activePlanRef = useRef<"single" | "pro">("pro");

  useEffect(() => {
    activePlanRef.current = selectedPlan;
  }, [selectedPlan]);

  const persistWallet = (next: PassWallet) => {
    setWallet(next);
    try {
      window.localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WALLET_STORAGE_KEY);
      if (saved) {
        const parsed: PassWallet = JSON.parse(saved);
        if (parsed?.transactionId || parsed?.accessToken) {
          setWallet(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!loading) {
      setScanStageIndex(0);
      return;
    }
    const timer = window.setInterval(() => {
      setScanStageIndex((prev) =>
        prev < SOCIAL_SCAN_STAGES.length - 1 ? prev + 1 : prev
      );
    }, 650);
    return () => window.clearInterval(timer);
  }, [loading]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const runLookup = async (
    targetNumber: string,
    txId?: string,
    accessToken?: string,
    onlyIfAlreadyUnlocked = false
  ) => {
    setError("");
    setPaymentStatusMessage("");
    setLoading(true);
    activeTargetNumberRef.current = targetNumber;

    try {
      const res = await fetch("/api/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawNumber: targetNumber,
          transactionId: txId,
          accessToken,
          onlyIfAlreadyUnlocked,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Unable to complete lookup.");
        setResult(null);
      } else {
        setResult(data.report);
        setUnlocked(Boolean(data.unlocked));
        if (data.walletState) {
          persistWallet(data.walletState);
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN) {
      initializePaddle({
        environment:
          process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox",
        token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
        eventCallback: async (event) => {
          const payload = (event as any)?.data as
            | { transaction_id?: string; custom_data?: Record<string, unknown> }
            | undefined;

          if (event?.name === "checkout.completed" && payload?.transaction_id) {
            const txId = String(payload.transaction_id);
            const customData = payload.custom_data || {};
            const planHint: "single" | "pro" =
              customData.planType === "single_report" || customData.planId === "single"
                ? "single"
                : customData.planType === "pro_pass" || customData.planId === "pro"
                ? "pro"
                : activePlanRef.current;

            const targetNum =
              activeTargetNumberRef.current ||
              buildInternationalNumber(selectedCountry.dialCode, phoneInput);

            setCheckoutOpening(null);
            setVerifyingPayment(true);
            setPaymentStatusMessage("Verifying your Paddle receipt and unlocking full dossier...");

            try {
              const verifyRes = await fetch("/api/verify-payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  transactionId: txId,
                  e164Number: targetNum,
                  planHint,
                }),
              });
              const verifyData = await verifyRes.json().catch(() => ({}));

              const granted = Number(
                verifyData?.creditsGranted || (planHint === "pro" ? 12 : 4)
              );

              const nextWallet: PassWallet = {
                accessToken:
                  typeof verifyData?.accessToken === "string"
                    ? verifyData.accessToken
                    : undefined,
                transactionId: txId,
                planId: planHint,
                planLabel:
                  planHint === "pro" ? "Premium Pass (12 Credits)" : "Standard Pass (4 Credits)",
                creditsRemaining:
                  typeof verifyData?.creditsRemaining === "number"
                    ? verifyData.creditsRemaining
                    : Math.max(0, granted - 1),
                unlockedNumbers:
                  Array.isArray(verifyData?.unlockedNumbers) &&
                  verifyData.unlockedNumbers.length > 0
                    ? verifyData.unlockedNumbers
                    : [targetNum],
              };
              persistWallet(nextWallet);

              await runLookup(targetNum, txId, nextWallet.accessToken, true);
              setPaymentStatusMessage(
                `Pass verified! ${Math.max(0, granted - 1)} bonus ${
                  Math.max(0, granted - 1) === 1 ? "credit" : "credits"
                } added to your session.`
              );
            } catch {
              await runLookup(targetNum, txId);
            } finally {
              setVerifyingPayment(false);
            }
          } else if (event?.name === "checkout.closed") {
            setCheckoutOpening(null);
          }
        },
      }).then((paddleInstance) => {
        if (paddleInstance) setPaddle(paddleInstance);
      });
    }
  }, [selectedCountry.dialCode, phoneInput]);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) {
      setError("Enter a phone number to scan for public social media profiles.");
      return;
    }
    const fullNumber = buildInternationalNumber(selectedCountry.dialCode, phoneInput);
    const activeTx =
      wallet && wallet.unlockedNumbers.includes(fullNumber) ? wallet.transactionId : undefined;
    await runLookup(fullNumber, activeTx, wallet?.accessToken, true);
  };

  const handleUseCreditUnlock = async () => {
    if (!wallet || !result?.e164) return;
    setVerifyingPayment(true);
    setPaymentStatusMessage("");
    try {
      const verifyRes = await fetch("/api/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transactionId: wallet.transactionId,
          e164Number: result.e164,
          planHint: wallet.planId,
        }),
      });

      if (!verifyRes.ok) {
        const errData = await verifyRes.json().catch(() => ({}));
        setError(errData?.error || "Could not verify your pass credit.");
        return;
      }

      const alreadyUnlocked = wallet.unlockedNumbers.includes(result.e164);
      const nextCredits = alreadyUnlocked
        ? wallet.creditsRemaining
        : Math.max(0, wallet.creditsRemaining - 1);
      const nextNumbers = alreadyUnlocked
        ? wallet.unlockedNumbers
        : [...wallet.unlockedNumbers, result.e164];

      persistWallet({
        ...wallet,
        creditsRemaining: nextCredits,
        unlockedNumbers: nextNumbers,
      });

      const lookupRes = await fetch("/api/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawNumber: result.e164,
          transactionId: wallet.transactionId,
          accessToken: wallet.accessToken,
          onlyIfAlreadyUnlocked: true,
        }),
      });
      const lookupData = await lookupRes.json();

      if (lookupRes.ok && lookupData?.report) {
        setResult(lookupData.report);
        setUnlocked(Boolean(lookupData.unlocked));
      }

      setPaymentStatusMessage(
        `Unlocked ${result.e164} using 1 pass credit (${nextCredits} remaining).`
      );
    } catch {
      setError("Network error while unlocking with credit.");
    } finally {
      setVerifyingPayment(false);
    }
  };

  const openPaddleCheckout = (plan: "single" | "pro") => {
    setSelectedPlan(plan);
    activePlanRef.current = plan;

    const priceId =
      plan === "pro"
        ? process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID
        : process.env.NEXT_PUBLIC_PADDLE_SINGLE_PRICE_ID;

    if (!priceId) {
      setError(
        `Missing ${
          plan === "pro"
            ? "NEXT_PUBLIC_PADDLE_PRO_PRICE_ID"
            : "NEXT_PUBLIC_PADDLE_SINGLE_PRICE_ID"
        } in .env.local.`
      );
      return;
    }

    if (!paddle) {
      setError("Paddle checkout is still initializing. Please try again in a moment.");
      return;
    }

    setError("");
    setCheckoutOpening(plan);

    const fullNumber =
      result?.e164 || buildInternationalNumber(selectedCountry.dialCode, phoneInput);
    activeTargetNumberRef.current = fullNumber;

    try {
      paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customData: {
          searchedNumber: fullNumber,
          planId: plan,
          planType: plan === "pro" ? "pro_pass" : "single_report",
        },
        settings: {
          displayMode: "overlay",
          theme: "dark",
          locale: "en",
        },
      });
    } catch (err: any) {
      setCheckoutOpening(null);
      setError(err?.message || "Unable to launch Paddle checkout.");
    }
  };

  const hasCreditForCurrentNumber =
    Boolean(wallet) &&
    ((wallet?.creditsRemaining ?? 0) > 0 ||
      (result?.e164 && (wallet?.unlockedNumbers ?? []).includes(result.e164)));

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto z-40">
        <div className="relative p-1.5 rounded-2xl bg-white/[0.06] border border-white/[0.12] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md z-50">
          <div className="relative flex flex-col sm:flex-row gap-2.5 p-1.5 bg-[#1b1d23]/95 backdrop-blur-xl rounded-[13px] z-40">
            <div className="relative flex items-center flex-1 min-w-0 z-40">
              <div ref={pickerRef} className="relative shrink-0 z-40">
                <button
                  type="button"
                  aria-label="Select country code"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="liquid-glass-pill flex items-center gap-2 text-white text-sm font-medium px-3 py-2.5 rounded-xl focus:outline-none focus:border-[#8aa5d6] cursor-pointer tabular-nums"
                >
                  <CountryFlag iso={selectedCountry.iso} name={selectedCountry.name} />
                  <span>{selectedCountry.dialCode}</span>
                  <ChevronDown className="w-4 h-4 text-zinc-400" />
                </button>

                {dropdownOpen && (
                  <div className="absolute left-0 mt-2 w-[min(18rem,calc(100vw-2.5rem))] sm:w-80 max-h-72 sm:max-h-80 rounded-2xl bg-[#1b1d23] border border-white/[0.12] shadow-2xl flex flex-col overflow-hidden z-[9999]">
                    <div className="relative p-2 border-b border-white/[0.08]">
                      <input
                        type="text"
                        value={countrySearch}
                        onChange={(e) => setCountrySearch(e.target.value)}
                        placeholder="Search all countries or +code..."
                        className="w-full px-3 py-2 rounded-lg bg-white/[0.05] text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-400/60"
                      />
                    </div>
                    <div className="overflow-y-auto divide-y divide-white/[0.04]">
                      {filteredCountries.length > 0 ? (
                        filteredCountries.map((c) => (
                          <button
                            key={`${c.iso}-${c.name}`}
                            type="button"
                            onClick={() => {
                              setSelectedCountry(c);
                              setDropdownOpen(false);
                              setCountrySearch("");
                            }}
                            className="w-full px-3.5 py-2.5 flex items-center justify-between text-left text-xs hover:bg-white/[0.07] transition cursor-pointer"
                          >
                            <span className="flex items-center gap-2.5 text-slate-200 truncate">
                              <CountryFlag iso={c.iso} name={c.name} />
                              <span className="truncate">{c.name}</span>
                            </span>
                            <span className="font-semibold text-[#8aa5d6] tabular-nums ml-2 shrink-0">
                              {c.dialCode}
                            </span>
                          </button>
                        ))
                      ) : (
                        <div className="p-4 text-center text-xs text-zinc-500">
                          No matching country found
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center flex-1 px-3 min-w-0">
                <PhoneCall className="w-4 h-4 text-[#8aa5d6] mr-2.5 shrink-0" />
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder={
                    selectedCountry.dialCode === "+355" ? "69 200 1234" : "212 555 0199"
                  }
                  className="w-full bg-transparent text-white placeholder:text-zinc-500 text-sm sm:text-base focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="numora-premium-btn px-6 py-3 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>{loading ? "Scanning..." : "Find Social Profiles"}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Live Telemetry Progress Bar */}
      {loading &&
        (() => {
          const totalStages = SOCIAL_SCAN_STAGES.length;
          const currentStep = Math.min(totalStages, scanStageIndex + 1);
          const pct = Math.min(94, Math.round((currentStep / totalStages) * 86) + 8);
          return (
            <div className="mt-5 max-w-xl mx-auto rounded-2xl bg-[#16181e]/95 border border-[#8aa5d6]/25 p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] space-y-3 text-left">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8aa5d6] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8aa5d6]" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-zinc-100 truncate">
                    {SOCIAL_SCAN_STAGES[scanStageIndex] ||
                      "Scanning public social media & identity graphs..."}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#9cb6e0] tabular-nums shrink-0">
                  {pct}%
                </span>
              </div>

              <div className="relative h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                <div
                  className="relative h-full rounded-full bg-[#5c7cb0] transition-all duration-500 ease-out overflow-hidden"
                  style={{ width: pct + "%" }}
                >
                  <span className="numora-scan-sheen absolute inset-0 block" />
                </div>
              </div>
            </div>
          );
        })()}

      {error && (
        <div className="max-w-2xl mx-auto rounded-xl border border-red-500/35 bg-red-950/30 px-4 py-3 text-xs sm:text-sm text-red-200 text-center">
          {error}
        </div>
      )}

      {/* Identical Shared Intelligence Dossier */}
      <IntelligenceDossier
        result={result}
        unlocked={unlocked}
        wallet={wallet}
        paymentStatusMessage={paymentStatusMessage}
        selectedPlan={selectedPlan}
        setSelectedPlan={setSelectedPlan}
        checkoutOpening={checkoutOpening}
        verifyingPayment={verifyingPayment}
        hasCreditForCurrentNumber={hasCreditForCurrentNumber}
        onUseCreditUnlock={handleUseCreditUnlock}
        onOpenPaddleCheckout={openPaddleCheckout}
      />
    </div>
  );
}
