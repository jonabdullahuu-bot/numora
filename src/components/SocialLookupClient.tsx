"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { COUNTRY_CODES, CountryOption } from "@/lib/countryCodes";
import {
  Search,
  Lock,
  CheckCircle2,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  ChevronDown,
  PhoneCall,
} from "@/components/NumoraIcons";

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
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(COUNTRY_CODES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [scanStageIndex, setScanStageIndex] = useState(0);
  const [unlocking, setUnlocking] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [credits, setCredits] = useState<number>(0);
  const [accessToken, setAccessToken] = useState<string>("");

  const pickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("numora_pass_wallet_v1");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed?.accessToken) setAccessToken(parsed.accessToken);
      if (typeof parsed?.creditsRemaining === "number") setCredits(parsed.creditsRemaining);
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

  const runSearch = async (overrideFull?: string, spendCredit = false) => {
    const rawToUse = (overrideFull ?? phoneInput).trim();
    if (!rawToUse) {
      setError("Enter a phone number to scan for public social media profiles.");
      return;
    }

    const fullNumber = overrideFull
      ? overrideFull.trim()
      : buildInternationalNumber(selectedCountry.dialCode, rawToUse);

    if (spendCredit) {
      setUnlocking(true);
    } else {
      setScanStageIndex(0);
      setLoading(true);
      setResult(null);
    }
    setError("");

    try {
      const res = await fetch("/api/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawNumber: fullNumber,
          accessToken: accessToken || undefined,
          onlyIfAlreadyUnlocked: !spendCredit,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to complete lookup.");
      }

      setResult(data.report);
      setUnlocked(Boolean(data.unlocked));

      if (data.walletState) {
        setCredits(data.walletState.creditsRemaining ?? 0);
        try {
          window.localStorage.setItem("numora_pass_wallet_v1", JSON.stringify(data.walletState));
        } catch {
          // ignore
        }
      }
    } catch (err: any) {
      setError(err?.message || "Lookup failed. Please check the number format.");
    } finally {
      setLoading(false);
      setUnlocking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch();
  };

  const idp = result?.identityProfile;
  const profiles = Array.isArray(idp?.profiles) ? idp.profiles : [];
  const emails = Array.isArray(idp?.emails) ? idp.emails : [];
  const redFlags = Array.isArray(result?.redFlags) ? result.redFlags : [];
  const safetyGuidance = Array.isArray(result?.safetyGuidance) ? result.safetyGuidance : [];
  const activityScore = typeof result?.activityScore === "number" ? result.activityScore : null;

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

      {/* 1-Click Sample Numbers */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400">
        <span>Try 1-click free scan:</span>
        <button
          type="button"
          onClick={() => {
            const us = COUNTRY_CODES.find((c) => c.iso === "US") || COUNTRY_CODES[1];
            setSelectedCountry(us);
            setPhoneInput("212 555 0199");
            runSearch("+1 212 555 0199");
          }}
          className="liquid-glass-pill inline-flex items-center gap-2 px-3 py-1 rounded-full text-zinc-200 hover:text-white transition cursor-pointer"
        >
          <CountryFlag iso="US" name="United States" />
          <span>
            US Line: <span className="text-[#8aa5d6] font-mono">+1 212 555 0199</span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            const gb = COUNTRY_CODES.find((c) => c.iso === "GB") || COUNTRY_CODES[2];
            setSelectedCountry(gb);
            setPhoneInput("7911 123456");
            runSearch("+44 7911 123456");
          }}
          className="liquid-glass-pill inline-flex items-center gap-2 px-3 py-1 rounded-full text-zinc-200 hover:text-white transition cursor-pointer"
        >
          <CountryFlag iso="GB" name="United Kingdom" />
          <span>
            UK Mobile: <span className="text-[#8aa5d6] font-mono">+44 7911 123456</span>
          </span>
        </button>
      </div>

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

      {/* Full Social & Telecom Dossier Card */}
      {result && (
        <div className="max-w-3xl mx-auto rounded-3xl bg-[#1b1d23] border border-white/[0.1] p-5 sm:p-7 space-y-5 text-left shadow-2xl animate-fade-up">
          {/* Header + Free Carrier Telemetry */}
          <div className="space-y-4 border-b border-white/[0.08] pb-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#8aa5d6]">
                  Full Social & Telecom Dossier · {result.country}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  {result.e164}
                </h3>
              </div>
              <span
                className={`px-3 py-1 rounded-full border text-xs font-semibold ${
                  result.spamRisk === "High"
                    ? "bg-red-500/15 border-red-500/40 text-red-300"
                    : result.spamRisk === "Medium"
                    ? "bg-[#cfa058]/15 border-[#cfa058]/35 text-[#dfc087]"
                    : "bg-[#4d6fa9]/15 border-[#8aa5d6]/35 text-[#b7cceb]"
                }`}
              >
                Fraud Risk: {result.spamRisk || "Evaluated"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#141519] border border-white/[0.06]">
                <span className="text-zinc-500 block text-[11px]">Carrier</span>
                <span className="font-semibold text-white mt-0.5 block truncate">
                  {result.carrier}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#141519] border border-white/[0.06]">
                <span className="text-zinc-500 block text-[11px]">Line Type</span>
                <span className="font-semibold text-white mt-0.5 block truncate">
                  {result.lineType}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#141519] border border-white/[0.06]">
                <span className="text-zinc-500 block text-[11px]">Region</span>
                <span className="font-semibold text-white mt-0.5 block truncate">
                  {result.location}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#141519] border border-white/[0.06]">
                <span className="text-zinc-500 block text-[11px]">Country</span>
                <span className="font-semibold text-white mt-0.5 block truncate">
                  {result.country}
                </span>
              </div>
            </div>
          </div>

          {/* Module 1: Identity & Social Media Footprint */}
          <div className="rounded-2xl border border-[#8aa5d6]/25 bg-[#141519] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#9cb6e0]">
                Identity & Social Media Footprint
              </h4>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/25 text-[#b7cceb]">
                {!unlocked
                  ? "Encrypted Identity Graph"
                  : idp?.matched
                  ? typeof idp.likelihood === "number"
                    ? `Match Confidence: ${idp.likelihood}/10`
                    : "Identity Record Matched"
                  : "No Public Social Match"}
              </span>
            </div>

            {!unlocked ? (
              <div className="space-y-3 select-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { net: "LinkedIn", role: "Professional Profile", badge: "Graph Indexed" },
                    { net: "Facebook", role: "Public Account", badge: "Graph Indexed" },
                    { net: "Instagram", role: "Social Profile", badge: "Graph Indexed" },
                    { net: "X / Twitter", role: "Social Handle", badge: "Graph Indexed" },
                    { net: "TikTok", role: "Creator Profile", badge: "Graph Indexed" },
                    { net: "GitHub", role: "Developer Profile", badge: "Graph Indexed" },
                  ].map((item) => (
                    <div
                      key={item.net}
                      className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4d6fa9]/40 to-white/10 border border-white/15 blur-[2px] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">{item.net}</div>
                          <div className="font-mono text-[11px] text-zinc-400 blur-[2.5px] truncate">
                            @••••••• · {item.role}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 shrink-0">
                        {item.badge}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {["YouTube", "Reddit", "Pinterest", "Stack Overflow", "Medium", "Tumblr"].map(
                    (extra) => (
                      <span
                        key={extra}
                        className="px-2.5 py-1 rounded-full text-[11px] bg-white/[0.03] border border-white/[0.07] text-zinc-400"
                      >
                        {extra}
                      </span>
                    )
                  )}
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#4d6fa9]/18 border border-[#8aa5d6]/30 text-[#b7cceb]">
                    +10 More Networks
                  </span>
                </div>
              </div>
            ) : idp?.matched ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-zinc-400 block">Associated Name</span>
                    <span className="font-semibold text-white text-sm mt-1 block">
                      {idp.fullName || result.ownerName || "Not publicly listed"}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-zinc-400 block">Role & Organization</span>
                    <span className="font-semibold text-white text-sm mt-1 block">
                      {[idp.jobTitle, idp.jobCompany].filter(Boolean).join(" - ") ||
                        "Not publicly listed"}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-zinc-400 block">Reported Location</span>
                    <span className="font-semibold text-white text-sm mt-1 block">
                      {idp.locationName || result.location}
                    </span>
                  </div>
                </div>

                {emails.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {emails.map((em: string) => (
                      <span
                        key={em}
                        className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#1b1d23] border border-white/[0.08] text-zinc-200"
                      >
                        {em}
                      </span>
                    ))}
                  </div>
                )}

                {profiles.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {profiles.map((p: any) => (
                      <a
                        key={p.url}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#4d6fa9]/16 hover:bg-[#4d6fa9]/26 border border-[#8aa5d6]/35 text-xs font-semibold text-[#c7daf5] transition"
                      >
                        <span>{p.network}</span>
                        {p.username && (
                          <span className="text-zinc-400 font-normal">@{p.username}</span>
                        )}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-zinc-400">
                    Identity matched, but no public social URLs are indexed for this number.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-zinc-400">
                No public social media profiles are indexed for{" "}
                <span className="font-mono text-zinc-200">{result.e164}</span>. Disposable VoIP
                numbers and private prepaid lines frequently have zero public social footprint.
              </p>
            )}
          </div>

          {/* Module 2 & 3: Telecom Activity, VoIP Forensics & Red Flags */}
          {!unlocked ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 select-none">
              <div className="p-4 rounded-2xl bg-[#141519] border border-white/[0.07] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Activity & VoIP Telemetry
                  </span>
                  <Lock className="w-3.5 h-3.5 text-[#8aa5d6]" />
                </div>
                <p className="text-xs text-zinc-500">
                  0–100 live line reachability score, Non-Fixed VoIP burner verdict, and prepaid
                  billing status locked in preview.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#141519] border border-white/[0.07] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Risk Red Flags & Safety Audit
                  </span>
                  <Lock className="w-3.5 h-3.5 text-[#8aa5d6]" />
                </div>
                <p className="text-xs text-zinc-500">
                  Full scam verdict summary, telecom red flags, and tailored caller safety guidance
                  locked in preview.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Activity Score & Prepaid Status */}
              <div className="rounded-2xl bg-[#141519] border border-white/[0.07] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Live Line Activity & Billing Telemetry
                  </span>
                  <span className="font-mono text-xs text-[#9cb6e0]">
                    {result.isPrepaid === true
                      ? "Prepaid / Disposable Billing"
                      : result.isPrepaid === false
                      ? "Standard Postpaid Line"
                      : "Billing Type Unspecified"}
                  </span>
                </div>

                {activityScore !== null && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">{result.activityStatus}</span>
                      <span className="font-mono font-bold text-white">{activityScore} / 100</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#5c7cb0]"
                        style={{ width: `${Math.min(100, Math.max(0, activityScore))}%` }}
                      />
                    </div>
                  </div>
                )}

                {result.riskSummary && (
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {result.riskSummary}
                  </p>
                )}
              </div>

              {/* Red Flags & Safety Guidance */}
              {(redFlags.length > 0 || safetyGuidance.length > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {redFlags.length > 0 && (
                    <div className="rounded-2xl bg-[#141519] border border-white/[0.07] p-4 space-y-2">
                      <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#dfc087]">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>Forensic Signals</span>
                      </div>
                      <ul className="space-y-1.5 text-zinc-300 list-disc pl-4">
                        {redFlags.map((flag: string) => (
                          <li key={flag}>{flag}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {safetyGuidance.length > 0 && (
                    <div className="rounded-2xl bg-[#141519] border border-white/[0.07] p-4 space-y-2">
                      <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#9cb6e0]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Safety Guidance</span>
                      </div>
                      <ul className="space-y-1.5 text-zinc-300 list-disc pl-4">
                        {safetyGuidance.map((tip: string) => (
                          <li key={tip}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Unlock Action Bar (when locked) */}
          {!unlocked && (
            <div className="rounded-2xl bg-[#141519] border border-[#8aa5d6]/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-bold text-white">
                  Unlock Full Social Media Profiles, Identity & Telecom Forensics
                </p>
                <p className="text-xs text-zinc-400">
                  One-time pass starting at $7.95 (4 full reports) · Zero monthly subscriptions.
                </p>
              </div>

              {credits > 0 && accessToken ? (
                <button
                  type="button"
                  disabled={unlocking}
                  onClick={() => runSearch(result.e164, true)}
                  className="px-5 py-3 rounded-xl bg-[#4f7de8] hover:bg-[#5e8af0] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{unlocking ? "Unlocking..." : `Use 1 Credit (${credits} Left)`}</span>
                </button>
              ) : (
                <Link
                  href="/pricing"
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0"
                >
                  <Lock className="w-4 h-4" />
                  <span>Unlock Full Dossier</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          )}

          <div className="pt-2 border-t border-white/[0.06] flex items-center gap-2 text-[11px] text-zinc-500">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
            <span>
              100% passive lookup — the phone owner is never notified. Informational use only (non-FCRA).
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
