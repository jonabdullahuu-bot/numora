'use client';
import { SiteHeader, SiteFooter } from "../../components/SiteChrome";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { initializePaddle, Paddle } from '@paddle/paddle-js';
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Lock,
  CreditCard,
  Scale,
  Copy,
  Check,
  ArrowRight,
} from "@/components/NumoraIcons";

interface StoredWallet {
  accessToken?: string;
  transactionId: string;
  planId: 'single' | 'pro';
  planLabel: string;
  creditsRemaining: number;
  unlockedNumbers: string[];
  expiresAt?: string;
}

export default function PricingPage() {
  const [paddle, setPaddle] = useState<Paddle>();
  const [openingTier, setOpeningTier] = useState<'single' | 'pro' | null>(null);
  const [message, setMessage] = useState<string>('');
  const [activeWallet, setActiveWallet] = useState<StoredWallet | null>(null);
  const [copiedToken, setCopiedToken] = useState<boolean>(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('numora_pass_wallet_v1');
      if (!raw) return;
      const parsed: StoredWallet = JSON.parse(raw);
      setActiveWallet(parsed);

      if (parsed?.accessToken) {
        fetch(`/api/tokens?token=${encodeURIComponent(parsed.accessToken)}`)
          .then((r) => (r.ok ? r.json() : null))
          .then((fresh) => {
            if (!fresh?.accessToken) return;
            const synced: StoredWallet = {
              accessToken: fresh.accessToken,
              transactionId: fresh.transactionId || parsed.transactionId,
              planId: fresh.planId === 'pro' ? 'pro' : 'single',
              planLabel: fresh.planLabel || parsed.planLabel,
              creditsRemaining: fresh.creditsRemaining,
              unlockedNumbers: fresh.unlockedNumbers || [],
              expiresAt: fresh.expiresAt,
            };
            setActiveWallet(synced);
            window.localStorage.setItem('numora_pass_wallet_v1', JSON.stringify(synced));
          })
          .catch(() => {});
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN) {
      initializePaddle({
        environment:
          process.env.NEXT_PUBLIC_PADDLE_ENV === 'production' ? 'production' : 'sandbox',
        token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
        eventCallback: async (event) => {
          const payload = (event as any)?.data;
          if (event?.name === 'checkout.completed' && payload?.transaction_id) {
            const planId =
              payload?.custom_data?.planId === 'single' ? 'single' : 'pro';
            const fallbackCredits = planId === 'pro' ? 12 : 4;

            try {
              const verifyRes = await fetch('/api/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  transactionId: String(payload.transaction_id),
                  planHint: planId,
                }),
              });
              const verifyData = await verifyRes.json().catch(() => ({}));
              const credits =
                verifyData?.creditsRemaining ?? verifyData?.creditsGranted ?? fallbackCredits;
              const nextWallet: StoredWallet = {
                accessToken: verifyData?.accessToken,
                transactionId: String(payload.transaction_id),
                planId,
                planLabel:
                  verifyData?.planLabel ||
                  (planId === 'pro'
                    ? 'Premium Pass (12 Credits)'
                    : 'Standard Pass (4 Credits)'),
                creditsRemaining: credits,
                unlockedNumbers: verifyData?.unlockedNumbers || [],
                expiresAt: verifyData?.expiresAt,
              };

              window.localStorage.setItem('numora_pass_wallet_v1', JSON.stringify(nextWallet));
              setActiveWallet(nextWallet);
              setOpeningTier(null);
              setMessage(
                `Payment verified! ${credits} lookup credit${credits === 1 ? '' : 's'} active. We also emailed your backup pass key.`
              );
            } catch {
              setOpeningTier(null);
              setMessage('Payment completed! Return to the search page to unlock any report.');
            }
          } else if (event?.name === 'checkout.closed') {
            setOpeningTier(null);
          }
        },
      }).then((instance) => {
        if (instance) setPaddle(instance);
      });
    }
  }, []);

  const handleBuyPass = (plan: 'single' | 'pro') => {
    const priceId =
      plan === 'pro'
        ? process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID
        : process.env.NEXT_PUBLIC_PADDLE_SINGLE_PRICE_ID;

    if (!priceId || !paddle) {
      setMessage('Checkout is still initializing - please wait a moment and try again.');
      return;
    }

    setMessage('');
    setOpeningTier(plan);

    paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customData: {
        planId: plan,
        planType: plan === 'pro' ? 'pro_pass' : 'single_report',
      },
      settings: {
        displayMode: 'overlay',
        theme: 'dark',
        locale: 'en',
      },
    });
  };

  const handleCopyToken = () => {
    if (!activeWallet?.accessToken) return;
    navigator.clipboard.writeText(activeWallet.accessToken);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-numora-grid text-slate-100">
      <SiteHeader />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 sm:space-y-14 animate-fade-up">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4d6fa9]/10 border border-[#8aa5d6]/25 text-[#8aa5d6] text-xs font-semibold">
            <CreditCard className="w-3.5 h-3.5" />
            <span>One-Time Passes · No Subscriptions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
            Pay Once. Unlock Reports Anytime.
          </h1>
          <p className="text-zinc-400 text-base leading-relaxed">
            Every NumoraLookup Pass is a one-time payment with no monthly subscription. Unlock publicly indexed social media profiles (LinkedIn, Facebook, X, GitHub), associated names and emails, carrier routing, VoIP burner detection, and live activity scores across 190+ countries.
          </p>
        </div>

        {/* Active Pass & Credit Balance Banner */}
        {(message || activeWallet?.accessToken) && (
          <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-[#4d6fa9]/10 border border-[#8aa5d6]/30 text-sm text-blue-100 space-y-3 numora-card">
            {message && <p className="font-medium text-blue-200">{message}</p>}
            {activeWallet?.accessToken && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-wider text-blue-300/80 font-semibold">
                    Active Pass · {activeWallet.creditsRemaining} Credit{activeWallet.creditsRemaining === 1 ? '' : 's'} Remaining
                  </div>
                  <div className="font-mono text-sm sm:text-lg font-bold tracking-wider text-white break-all">
                    {activeWallet.accessToken}
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyToken}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedToken ? (
                      <Check className="w-3.5 h-3.5 text-[#8aa5d6]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedToken ? 'Copied' : 'Copy Key'}</span>
                  </button>
                  <Link
                    href="/"
                    className="px-4 py-2 rounded-xl bg-blue-400 hover:bg-blue-300 text-slate-950 font-bold text-xs shrink-0"
                  >
                    Search Now
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Standard Pass */}
          <div className="rounded-2xl sm:rounded-3xl bg-[#1b1d23] border border-white/[0.09] apple-card p-5 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Standard Pass
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/[0.06] text-zinc-300 tabular-nums">
                  ~$1.99 / lookup
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-5xl font-extrabold text-white tabular-nums">
                  $7.95
                </span>
                <span className="text-xs font-semibold text-[#8aa5d6]">
                  one-time · 4 credits
                </span>
              </div>

              <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                Great for checking a few unknown callers, suspicious texts, or online profiles
                without a subscription.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-zinc-300 border-t border-white/[0.07] pt-6">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                  <span>4 full report unlocks</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                  <span>Public social media profiles, associated name & linked emails</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                  <span>Carrier, VoIP burner, prepaid & live activity telemetry</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                  <span>One-time charge · No auto-renewal</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              disabled={openingTier !== null}
              onClick={() => handleBuyPass('single')}
              className="mt-8 w-full py-3.5 px-5 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
            >
              <Lock className="w-4 h-4" />
              <span>
                {openingTier === 'single' ? 'Opening Checkout...' : 'Get Standard Pass · $7.95'}
              </span>
            </button>
          </div>

          {/* Premium Pass */}
          <div className="rounded-2xl sm:rounded-3xl bg-[#1b1d23]  via-[#0d152c] to-[#080d1b] border border-[#8aa5d6]/50 p-5 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8aa5d6]">
                  Premium Pass
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/35 text-[#9cb6e0] tabular-nums">
                  Best Value · $1.33 / lookup
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-5xl font-extrabold text-white tabular-nums">
                  $15.95
                </span>
                <span className="text-xs font-semibold text-[#8aa5d6]">
                  one-time · 12 credits
                </span>
              </div>

              <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                Save 33% per report vs. Standard Pass - ideal for dating safety, marketplace
                checks, and frequent number screening.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200 border-t border-white/[0.09] pt-6">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                  <span>12 full report unlocks (3x credits)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                  <span>Public social media profiles, associated name & linked emails</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                  <span>Carrier, VoIP burner, prepaid & live activity telemetry</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                  <span>Single one-time payment · Never auto-renews</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              disabled={openingTier !== null}
              onClick={() => handleBuyPass('pro')}
              className="mt-8 group numora-premium-btn w-full py-3.5 px-5 rounded-xl text-white text-sm font-semibold tracking-tight flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-[#e6cfa4]" />
              <span>
                {openingTier === 'pro' ? 'Opening Checkout...' : 'Get Premium Pass · $15.95'}
              </span>
            </button>
          </div>
        </div>

        {/* Free Preview vs. Unlocked Forensic Dossier Comparison */}
        <section className="max-w-4xl mx-auto pt-4 space-y-5">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8aa5d6]">
              Report Tier Breakdown
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Free Carrier Check vs. Full Forensic Pass
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Every lookup starts with free live carrier and line-type telemetry. Spend 1 pass
              credit only when you need the complete 4-module forensic dossier.
            </p>
          </div>

          <div className="rounded-3xl bg-[#1b1d23] border border-white/[0.09] apple-card overflow-hidden">
            <div className="grid grid-cols-12 px-5 py-3.5 border-b border-white/[0.08] bg-[#141519] text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              <div className="col-span-6 sm:col-span-6">Telecom Intelligence Field</div>
              <div className="col-span-3 sm:col-span-3 text-center">Free Scan</div>
              <div className="col-span-3 sm:col-span-3 text-center text-[#9cb6e0]">Pass Unlock</div>
            </div>
            <div className="divide-y divide-white/[0.06] text-xs sm:text-sm">
              {[
                ["Mobile, Landline & Basic Line Type", "Included", "Included"],
                ["Primary Carrier / Network Operator", "Included", "Included"],
                ["Country, Region & Headline Risk Tier", "Included", "Included"],
                ["Public Social Media Profiles (LinkedIn, Facebook, X, GitHub)", "Redacted", "Unlocked"],
                ["Associated Name, Job Role, Company & Linked Emails", "Redacted", "Unlocked"],
                ["Non-Fixed VoIP & Burner App Verdict (TextNow / Google Voice)", "Redacted", "Unlocked"],
                ["Live Line Activity & Reachability Score (0–100)", "Redacted", "Unlocked"],
                ["Prepaid vs. Postpaid Contract Billing Status", "Redacted", "Unlocked"],
                ["E.164, International & National Dialing Audit", "Redacted", "Unlocked"],
                ["Actionable Scam & Verification Guidance", "Redacted", "Unlocked"],
                ["Re-opening Previously Unlocked Reports", "—", "0 Extra Credits"],
              ].map(([field, freeVal, paidVal]) => (
                <div
                  key={field}
                  className="grid grid-cols-12 items-center px-5 py-3.5 gap-2 hover:bg-white/[0.02] transition"
                >
                  <div className="col-span-6 sm:col-span-6 text-zinc-200 font-medium">{field}</div>
                  <div className="col-span-3 sm:col-span-3 text-center text-zinc-400">{freeVal}</div>
                  <div className="col-span-3 sm:col-span-3 text-center font-semibold text-[#9cb6e0]">
                    {paidVal}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* One-Time Pass vs. Monthly Subscription Sites */}
        <section className="max-w-4xl mx-auto pt-2 space-y-5">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8aa5d6]">
              Why Pay Once Beats Subscriptions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              NumoraLookup vs. Monthly Subscription Sites
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Unlike traditional social lookup and people-search sites (such as Social Catfish or
              Spokeo) that charge $28–$40+/month automatically, NumoraLookup uses transparent
              one-time credit passes.
            </p>
          </div>

          <div className="rounded-3xl bg-[#1b1d23] border border-white/[0.09] apple-card overflow-hidden">
            <div className="grid grid-cols-12 px-5 py-3.5 border-b border-white/[0.08] bg-[#141519] text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              <div className="col-span-4">Comparison</div>
              <div className="col-span-4 text-center text-[#9cb6e0]">NumoraLookup Pass</div>
              <div className="col-span-4 text-center">Subscription Sites</div>
            </div>
            <div className="divide-y divide-white/[0.06] text-xs sm:text-sm">
              {[
                ["Pricing Structure", "$7.95 One-Time (4 Credits)", "$28–$40+/mo Auto-Renewal"],
                ["Social Profile Discovery", "LinkedIn, Facebook, X, GitHub", "Locked behind monthly plan"],
                ["International Numbers", "190+ Countries Supported", "Primarily US-only records"],
                ["Account / Cancellation", "Zero signup · Nothing to cancel", "Account & cancellation hoops"],
                ["Target Privacy", "100% Passive · Never Notifies", "Varies by provider"],
              ].map(([label, numoraVal, otherVal]) => (
                <div
                  key={label}
                  className="grid grid-cols-12 items-center px-5 py-3.5 gap-2 hover:bg-white/[0.02] transition"
                >
                  <div className="col-span-4 text-zinc-200 font-medium">{label}</div>
                  <div className="col-span-4 text-center font-semibold text-[#9cb6e0]">
                    {numoraVal}
                  </div>
                  <div className="col-span-4 text-center text-zinc-400">{otherVal}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expanded Pre-Purchase & Billing FAQ */}
        <section className="max-w-4xl mx-auto pt-2 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8aa5d6]">
              Billing & Credit Rules
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Frequently Asked Questions About Passes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#1b1d23] border border-white/[0.08] apple-card p-5 space-y-2">
              <h3 className="text-sm font-bold text-white">Do I need to create an account?</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                No signup or password is required. Credits activate immediately in your browser upon
                checkout, and Paddle emails a backup NMR access key so you can restore your balance
                on any phone or computer via the Dashboard.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1b1d23] border border-white/[0.08] apple-card p-5 space-y-2">
              <h3 className="text-sm font-bold text-white">Does re-checking the same number cost another credit?</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                No. Each new phone number dossier costs 1 credit. Any number you have already
                unlocked on your pass stays accessible for free whenever you search it again or
                reopen it from your Dashboard.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1b1d23] border border-white/[0.08] apple-card p-5 space-y-2">
              <h3 className="text-sm font-bold text-white">Is there any monthly subscription or auto-renewal?</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Never. Both the Standard Pass ($7.95 for 4 credits) and Premium Pass ($15.95 for 12
                credits) are single one-time purchases. Your card is never stored for recurring
                charges.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1b1d23] border border-white/[0.08] apple-card p-5 space-y-2">
              <h3 className="text-sm font-bold text-white">Which countries and carriers are supported?</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                NumoraLookup supports international E.164 phone numbers across 200+ countries,
                including US, UK, Canadian, European, and Australian mobile carriers, landlines, and
                non-fixed VoIP apps.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1b1d23] border border-white/[0.08] apple-card p-5 space-y-2">
              <h3 className="text-sm font-bold text-white">Will the owner know I unlocked their number?</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                No. Every lookup runs via passive carrier and numbering-plan telemetry queries. No
                call, SMS, ping, or notification is ever sent to the target phone number.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1b1d23] border border-white/[0.08] apple-card p-5 space-y-2">
              <h3 className="text-sm font-bold text-white">What payment methods and invoices are supported?</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Checkout is handled by Paddle.com (our Merchant of Record) and supports major
                credit/debit cards, Apple Pay, Google Pay, and PayPal with instant tax/VAT receipts.
              </p>
            </div>
          </div>

          <div className="text-center pt-1">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#8aa5d6] hover:text-blue-300 font-medium transition"
            >
              <span>Already purchased a pass? View balance or restore on another device</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-zinc-400">
          <div className="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.07] flex items-start gap-3 numora-card">
            <ShieldCheck className="w-4 h-4 text-[#8aa5d6] shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-200">Merchant of Record:</strong> All payments,
              invoices, and applicable sales taxes/VAT are securely processed by Paddle.com.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.07] flex items-start gap-3 numora-card">
            <Scale className="w-4 h-4 text-[#d5be96] shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-200">Informational Use Only:</strong> NumoraLookup is not a
              Consumer Reporting Agency under the FCRA and cannot be used for credit, tenant, or
              employment screening.
            </p>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Product",
                  "name": "NumoraLookup One-Time Lookup Passes",
                  "description": "One-time reverse phone lookup passes for discovering publicly indexed social media profiles, associated identity details, and VoIP burner forensics with no subscription.",
                  "brand": { "@type": "Brand", "name": "NumoraLookup" },
                  "offers": [
                    {
                      "@type": "Offer",
                      "name": "Standard Pass (4 Credits)",
                      "price": "7.95",
                      "priceCurrency": "USD",
                      "availability": "https://schema.org/InStock",
                      "url": "https://numoralookup.com/pricing"
                    },
                    {
                      "@type": "Offer",
                      "name": "Premium Pass (12 Credits)",
                      "price": "15.95",
                      "priceCurrency": "USD",
                      "availability": "https://schema.org/InStock",
                      "url": "https://numoralookup.com/pricing"
                    }
                  ]
                },
                {
                  "@type": "FAQPage",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "Do I need to create an account?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "No signup or password is required. Credits activate immediately in your browser upon checkout, and Paddle emails a backup NMR access key so you can restore your balance on any device."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Does re-checking the same number cost another credit?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "No. Each new phone number dossier costs 1 credit, and any previously unlocked number stays accessible for free."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Is there any monthly subscription or auto-renewal?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Never. Both the Standard Pass ($7.95 for 4 credits) and Premium Pass ($15.95 for 12 credits) are single one-time purchases."
                      }
                    }
                  ]
                }
              ]
            }),
          }}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
