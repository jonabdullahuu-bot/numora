"use client";

import React from "react";
import {
  Fingerprint,
  Coins,
  CheckCircle2,
  BadgeCheck,
  Lock,
  Sparkles,
  CreditCard,
  ShieldCheck,
} from "@/components/NumoraIcons";

export interface PassWallet {
  transactionId: string;
  accessToken?: string;
  expiresAt?: string;
  planId: "single" | "pro";
  planLabel: string;
  creditsRemaining: number;
  unlockedNumbers: string[];
}

export const WALLET_STORAGE_KEY = "numora_pass_wallet_v1";

interface IntelligenceDossierProps {
  result: any;
  unlocked: boolean;
  wallet: PassWallet | null;
  paymentStatusMessage: string;
  selectedPlan: "single" | "pro";
  setSelectedPlan: (plan: "single" | "pro") => void;
  checkoutOpening: "single" | "pro" | null;
  verifyingPayment: boolean;
  hasCreditForCurrentNumber: boolean;
  onUseCreditUnlock: () => void;
  onOpenPaddleCheckout: (plan: "single" | "pro") => void;
}

export default function IntelligenceDossier({
  result,
  unlocked,
  wallet,
  paymentStatusMessage,
  selectedPlan,
  setSelectedPlan,
  checkoutOpening,
  verifyingPayment,
  hasCreditForCurrentNumber,
  onUseCreditUnlock,
  onOpenPaddleCheckout,
}: IntelligenceDossierProps) {
  if (!result) return null;

  const riskBarWidth =
    result.spamRisk === "High" ? "88%" : result.spamRisk === "Medium" ? "54%" : "18%";
  const riskBarTone =
    result.spamRisk === "High"
      ? "bg-rose-400"
      : result.spamRisk === "Medium"
      ? "bg-[#cfa058]"
      : "bg-[#8aa5d6]";
  const riskTextTone =
    result.spamRisk === "High"
      ? "text-rose-400"
      : result.spamRisk === "Medium"
      ? "text-[#dfc087]"
      : "text-[#8aa5d6]";

  const idp = (result as any)?.identityProfile;
  const profiles = Array.isArray(idp?.profiles) ? idp.profiles : [];
  const emails = Array.isArray(idp?.emails) ? idp.emails : [];

  return (
    <div className="mt-8 sm:mt-12 rounded-3xl apple-card overflow-x-clip shadow-2xl text-left">
      {/* Dossier Header */}
      <div className="p-5 sm:p-7 lg:px-8 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4 bg-[#181a20]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#4d6fa9]/16 border border-[#8aa5d6]/30 flex items-center justify-center text-[#9cb6e0] shrink-0">
            <Fingerprint className="w-5 h-5" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#8aa5d6]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8aa5d6]" />
              <span>Intelligence Dossier</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tabular-nums tracking-tight break-all mt-0.5">
              {result.e164}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {wallet && wallet.creditsRemaining > 0 && (
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#4d6fa9]/14 text-[#b7cceb] border border-[#8aa5d6]/25 flex items-center gap-1.5 tabular-nums">
              <Coins className="w-3.5 h-3.5 text-[#8aa5d6]" />
              {wallet.creditsRemaining} Credits Available
            </span>
          )}
          <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#141519] text-[#b7cceb] border border-white/[0.1] flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6]" />
            <span>{unlocked ? `Verified Line · ${result.lineType}` : "Verified E.164 Number"}</span>
          </span>
        </div>
      </div>

      {paymentStatusMessage && (
        <div className="mx-5 sm:mx-8 mt-6 px-4 py-3 rounded-xl bg-[#4d6fa9]/12 border border-[#8aa5d6]/25 text-xs sm:text-sm text-[#c7daf5] flex items-center gap-2">
          <BadgeCheck className="w-4 h-4 text-[#8aa5d6] shrink-0" />
          <span>{paymentStatusMessage}</span>
        </div>
      )}

      {/* Carrier & Risk Telemetry Row (Unlocked with Pass) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 p-5 sm:p-7 lg:px-8 border-b border-white/[0.07]">
        <div className="bg-[#141519] p-4 sm:p-5 rounded-2xl border border-white/[0.07] flex flex-col justify-between gap-2">
          <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
            Carrier / Network
          </p>
          <p
            className={
              unlocked
                ? "font-semibold text-white text-base leading-snug"
                : "font-mono text-zinc-400 text-sm select-none blur-[3px]"
            }
          >
            {unlocked ? result.carrier : "••••••••••••••"}
          </p>
        </div>

        <div className="bg-[#141519] p-4 sm:p-5 rounded-2xl border border-white/[0.07] flex flex-col justify-between gap-2">
          <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
            Region / Country
          </p>
          <p
            className={
              unlocked
                ? "font-semibold text-white text-base leading-snug"
                : "font-mono text-zinc-400 text-sm select-none blur-[3px]"
            }
          >
            {unlocked ? result.location : "••••••••••••"}
          </p>
        </div>

        <div className="bg-[#141519] p-4 sm:p-5 rounded-2xl border border-white/[0.07] flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
              Spam & Fraud Risk
            </p>
            <span
              className={
                unlocked
                  ? ["text-xs font-semibold", riskTextTone].join(" ")
                  : "text-xs font-mono text-zinc-500"
              }
            >
              {unlocked ? `${result.spamRisk} Risk` : "Locked"}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
            <div
              className={[
                "h-full rounded-full transition-all duration-700",
                unlocked ? riskBarTone : "bg-zinc-700",
              ].join(" ")}
              style={{ width: unlocked ? riskBarWidth : "28%" }}
            />
          </div>
        </div>
      </div>

      {/* Deep Telecom Forensics (Heavily Frosted & Redacted When Locked) */}
      <div className="p-5 sm:p-7 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#8aa5d6]">
              Social Media Profiles, Identity & Deep Telecom Forensics
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Publicly indexed social profiles (LinkedIn, Facebook, X, GitHub), associated identity
              records, carrier routing, and live reachability telemetry
            </p>
          </div>
          <span
            className={[
              "px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border inline-flex items-center gap-1.5",
              unlocked
                ? "bg-[#4d6fa9]/16 border-[#8aa5d6]/30 text-[#b7cceb]"
                : "bg-[#141519] border-white/[0.1] text-zinc-300",
            ].join(" ")}
          >
            {unlocked ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6]" />
            ) : (
              <Lock className="w-3 h-3 text-[#d5be96]" />
            )}
            <span>{unlocked ? "Forensics Unlocked" : "Encrypted Preview"}</span>
          </span>
        </div>

        <div className="relative rounded-2xl overflow-hidden">
          <div
            aria-hidden={!unlocked}
            className={[
              "space-y-5 transition-all duration-500",
              !unlocked
                ? "select-none blur-[16px] opacity-25 saturate-50 pointer-events-none scale-[0.99]"
                : "",
            ].join(" ")}
          >
            {/* Identity & Social Media Footprint */}
            <div className="rounded-2xl border border-[#8aa5d6]/25 bg-[#141519] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9cb6e0]">
                  Identity & Social Media Footprint
                </h4>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/25 text-[#b7cceb]">
                  {!unlocked
                    ? "Encrypted Identity Graph"
                    : idp?.matched
                    ? typeof idp.likelihood === "number"
                      ? "Match Confidence: " + idp.likelihood + "/10"
                      : "Identity Record Matched"
                    : "No Public Social Match"}
                </span>
              </div>

              {!unlocked ? (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      { net: "LinkedIn", role: "Professional Profile", status: "Graph Indexed" },
                      { net: "Facebook", role: "Public Account", status: "Graph Indexed" },
                      { net: "Instagram", role: "Social Profile", status: "Graph Indexed" },
                      { net: "X / Twitter", role: "Social Handle", status: "Graph Indexed" },
                      { net: "TikTok", role: "Creator Profile", status: "Graph Indexed" },
                      { net: "GitHub", role: "Developer Profile", status: "Graph Indexed" },
                    ].map((card) => (
                      <div
                        key={card.net}
                        className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4d6fa9]/45 to-white/10 border border-white/15 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-white truncate">
                              {card.net}
                            </div>
                            <div className="font-mono text-[11px] text-zinc-400 truncate">
                              @••••••• · {card.role}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/25 text-[#b7cceb] shrink-0">
                          {card.status}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {["YouTube", "Reddit", "Pinterest", "Stack Overflow", "Medium", "Tumblr"].map(
                      (extra) => (
                        <span
                          key={extra}
                          className="px-2.5 py-0.5 rounded-full text-[11px] bg-white/[0.03] border border-white/[0.07] text-zinc-400"
                        >
                          {extra}
                        </span>
                      )
                    )}
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#4d6fa9]/18 border border-[#8aa5d6]/30 text-[#b7cceb]">
                      +10 More Networks
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05]">
                      <span className="text-zinc-400 block text-[11px]">Associated Name</span>
                      <span className="font-semibold text-white mt-0.5 block">
                        ••••••• •••••••
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05]">
                      <span className="text-zinc-400 block text-[11px]">Role & Organization</span>
                      <span className="font-semibold text-white mt-0.5 block">••••••••••••</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05]">
                      <span className="text-zinc-400 block text-[11px]">Linked Emails</span>
                      <span className="font-semibold text-white mt-0.5 block">
                        ••••••@••••••.com
                      </span>
                    </div>
                  </div>
                </div>
              ) : idp?.matched ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-zinc-400 block">Associated Name</span>
                      <span className="font-semibold text-white text-sm mt-1 block">
                        {idp.fullName || "Not publicly listed"}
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
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                        Associated Email Addresses
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {emails.map((email: string) => (
                          <span
                            key={email}
                            className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#1b1d23] border border-white/[0.08] text-zinc-200"
                          >
                            {email}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                      Discovered Social & Public Profiles ({profiles.length})
                    </span>
                    {profiles.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {profiles.map((p: any) => (
                          <a
                            key={p.url}
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#4d6fa9]/14 hover:bg-[#4d6fa9]/24 border border-[#8aa5d6]/30 text-xs font-semibold text-[#c7daf5] transition"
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
                        Identity record matched, but no public social media URLs are indexed for
                        this line.
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  No public social media or workforce profiles are publicly indexed for{" "}
                  <span className="font-mono text-zinc-200">{result.e164}</span>. Disposable VoIP
                  numbers, prepaid SIMs, and private numbers often have no public identity graph.
                </p>
              )}
            </div>

            {/* Module 1: Overall Risk & Scam Verdict Banner */}
            <div
              className={[
                "p-5 rounded-2xl border",
                unlocked && result.spamRisk === "High"
                  ? "bg-rose-500/10 border-rose-500/30"
                  : unlocked && result.spamRisk === "Medium"
                  ? "bg-[#cfa058]/10 border-[#cfa058]/30"
                  : "bg-[#4d6fa9]/10 border-[#8aa5d6]/25",
              ].join(" ")}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  1. Forensic Risk & Burner Verdict
                </span>
                <span
                  className={[
                    "text-xs font-bold px-2.5 py-0.5 rounded-full",
                    unlocked && result.spamRisk === "High"
                      ? "bg-rose-500/20 text-rose-300"
                      : unlocked && result.spamRisk === "Medium"
                      ? "bg-[#cfa058]/15 text-[#e6cca0]"
                      : "bg-[#4d6fa9]/20 text-blue-300",
                  ].join(" ")}
                >
                  {unlocked ? result.spamRisk + " Anomaly Risk" : "Encrypted Classification"}
                </span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-white mt-2">
                {unlocked
                  ? result.riskSummary || "Telecom & routing profile analyzed."
                  : "Forensic burner classification and carrier trust verdict redacted until pass unlock."}
              </p>
              {unlocked ? (
                Array.isArray(result.redFlags) &&
                result.redFlags.length > 0 && (
                  <ul className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-3">
                    {result.redFlags.map((flag: string, idx: number) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-slate-200 flex items-start gap-2"
                      >
                        <span className="text-[#8aa5d6] font-bold mt-0.5">•</span>
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                )
              ) : (
                <ul className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-3">
                  <li className="text-xs sm:text-sm text-slate-300">
                    • Non-fixed VoIP and wholesale virtual gateway routing audit redacted
                  </li>
                  <li className="text-xs sm:text-sm text-slate-300">
                    • Prepaid carrier billing status and live reachability profile redacted
                  </li>
                </ul>
              )}
            </div>

            {/* Module 2 & 3: Line Forensics + Live Line Activity Score */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-white/[0.07] bg-[#141519] p-5 space-y-3.5">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#8aa5d6]">
                    2. Line & Burner VoIP Forensics
                  </h4>
                  <span className="text-[11px] text-zinc-400">Carrier Intel</span>
                </div>

                <div className="flex items-center justify-between text-sm gap-3">
                  <span className="text-zinc-400">Line Classification</span>
                  <span className="font-semibold text-white">
                    {unlocked ? result.lineType : "••••••••••••"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm gap-3">
                  <span className="text-zinc-400">Virtual / Non-Fixed VoIP</span>
                  <span
                    className={[
                      "font-semibold",
                      !unlocked
                        ? "text-zinc-300"
                        : result.isNonFixedVoip
                        ? "text-rose-400"
                        : result.isVoip
                        ? "text-[#dfc087]"
                        : "text-[#8aa5d6]",
                    ].join(" ")}
                  >
                    {!unlocked
                      ? "••••••••••••"
                      : result.isNonFixedVoip
                      ? "Yes (App / Virtual Burner)"
                      : result.isVoip
                      ? "Fixed VoIP (Wireline/Cloud)"
                      : "No (Physical Telecom Line)"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm gap-3">
                  <span className="text-zinc-400">Prepaid Billing Status</span>
                  <span className="font-semibold text-white">
                    {!unlocked
                      ? "••••••••••••"
                      : result.isPrepaid === true
                      ? "Prepaid Line"
                      : result.isPrepaid === false
                      ? "Postpaid / Contract Carrier"
                      : "Not Disclosed by Carrier"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm gap-3">
                  <span className="text-zinc-400">Underlying Carrier</span>
                  <span className="font-semibold text-white">
                    {unlocked ? result.carrier : "••••••••••••"}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#141519] p-5 space-y-3.5">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#8aa5d6]">
                    3. Live Line Activity & Reachability
                  </h4>
                  <span className="text-[11px] font-semibold text-zinc-300 tabular-nums">
                    {!unlocked
                      ? "Score: •• / 100"
                      : typeof result.activityScore === "number"
                      ? "Score: " + result.activityScore + " / 100"
                      : "Network Status"}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                    <span>Telecom Activity Index</span>
                    <span className="font-semibold text-white">
                      {!unlocked
                        ? "••%"
                        : typeof result.activityScore === "number"
                        ? result.activityScore + "%"
                        : "Verified"}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white/[0.07] overflow-hidden">
                    <div
                      className={[
                        "h-full rounded-full transition-all",
                        !unlocked
                          ? "bg-[#5c7cb0]"
                          : typeof result.activityScore === "number" && result.activityScore <= 30
                          ? "bg-rose-400"
                          : typeof result.activityScore === "number" && result.activityScore < 70
                          ? "bg-[#cfa058]"
                          : "bg-[#8aa5d6]",
                      ].join(" ")}
                      style={{
                        width:
                          (unlocked
                            ? typeof result.activityScore === "number"
                              ? Math.max(8, Math.min(100, result.activityScore))
                              : 82
                            : 64) + "%",
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm gap-3">
                  <span className="text-zinc-400">Connection State</span>
                  <span className="font-semibold text-white text-right">
                    {unlocked
                      ? result.activityStatus || "Active Carrier Assignment"
                      : "••••••••••••"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm gap-3">
                  <span className="text-zinc-400">Numbering Plan Valid</span>
                  <span className="font-semibold text-[#8aa5d6]">
                    {!unlocked
                      ? "••••••••"
                      : result.isValid !== false
                      ? "Valid & Assignable"
                      : "Invalid"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm gap-3">
                  <span className="text-zinc-400">Telemetry Source</span>
                  <span className="font-semibold text-slate-200 uppercase">
                    {!unlocked
                      ? "••••••••••••"
                      : result.dataSource === "trestle"
                      ? "Trestle Phone Intelligence"
                      : "Global Telecom Registry"}
                  </span>
                </div>
              </div>
            </div>

            {/* Module 4: International Numbering & Safety Audit */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#141519] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-300">
                  4. International Numbering & Safety Audit
                </h4>
                <span className="text-[11px] text-zinc-400">E.164 & Hygiene</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-zinc-400 block">E.164 Canonical</span>
                  <span className="font-mono font-semibold text-white mt-1 block tabular-nums">
                    {unlocked ? result.e164 : "+•• ••• ••• ••••"}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-zinc-400 block">International Dialing</span>
                  <span className="font-mono font-semibold text-white mt-1 block tabular-nums">
                    {unlocked ? result.internationalFormat || result.e164 : "+•• •••• ••••••"}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-zinc-400 block">National / Local Format</span>
                  <span className="font-mono font-semibold text-white mt-1 block tabular-nums">
                    {unlocked ? result.nationalFormat || result.e164 : "•••• ••••••"}
                  </span>
                </div>
              </div>

              {unlocked &&
                Array.isArray(result.safetyGuidance) &&
                result.safetyGuidance.length > 0 && (
                  <div className="pt-2 border-t border-white/[0.06]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Recommended Verification Steps
                    </p>
                    <ul className="space-y-1.5">
                      {result.safetyGuidance.map((tip: string, idx: number) => (
                        <li
                          key={idx}
                          className="text-xs sm:text-sm text-zinc-300 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          </div>

          {/* Floating Frosted Security Vault Overlay */}
          {!unlocked && (
            <div className="absolute inset-0 z-20 flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#141519]/45 via-[#141519]/75 to-[#141519]/92">
              <div className="w-full max-w-md rounded-2xl bg-[#181a21]/95 backdrop-blur-xl border border-[#8aa5d6]/30 p-5 sm:p-6 text-center shadow-[0_24px_70px_-16px_rgba(0,0,0,0.92)] space-y-4">
                <div className="mx-auto w-12 h-12 rounded-2xl bg-[#4d6fa9]/18 border border-[#8aa5d6]/35 flex items-center justify-center text-[#9cb6e0]">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/25 text-[10px] font-mono uppercase tracking-[0.16em] text-[#9cb6e0]">
                    5 Forensic & Identity Modules Locked
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Deep Telemetry Redacted
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Unlock this dossier to reveal matched social media profiles, associated name
                    & emails, VoIP burner verdict, and live reachability score for{" "}
                    <span className="font-mono text-zinc-200 tabular-nums">{result.e164}</span>.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-left text-[11px] text-zinc-300 pt-1">
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141519] border border-white/[0.06]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                    <span className="truncate">VoIP Burner Verdict</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141519] border border-white/[0.06]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                    <span className="truncate">Activity Score (0–100)</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141519] border border-white/[0.06]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                    <span className="truncate">Prepaid & Routing</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141519] border border-white/[0.06]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                    <span className="truncate">Name & Social Profiles</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("unlock-pass-panel");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="numora-premium-btn w-full py-3 px-4 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#e6cfa4]" />
                  <span>
                    {hasCreditForCurrentNumber
                      ? "Unlock Instantly with 1 Credit Below"
                      : "Select One-Time Pass Below"}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {!unlocked && (
          <div
            id="unlock-pass-panel"
            className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-[#16181e] border border-white/[0.1] space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left border-b border-white/[0.07] pb-5">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#4d6fa9]/16 border border-[#8aa5d6]/28 text-[#9cb6e0] flex items-center justify-center shrink-0 mt-0.5">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#8aa5d6]">
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>One-Time Pass Selection · No Recurring Billing</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-bold text-white mt-1">
                    Select a Pass to Reveal Dossier for{" "}
                    <span className="text-[#8aa5d6] tabular-nums">{result.e164}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Unlock matched public social media profiles, associated identity details, and
                    full VoIP forensics immediately, plus extra credits for future lookups.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-300 bg-[#141519] border border-white/[0.08] px-3.5 py-2 rounded-xl shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                <span>Instant Unblur · Paddle Secured</span>
              </div>
            </div>

            {/* Active Pass Credit Banner */}
            {hasCreditForCurrentNumber && wallet && (
              <div className="p-4 rounded-2xl bg-[#4d6fa9]/12 border border-[#8aa5d6]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-left">
                  <p className="text-sm font-bold text-[#c7daf5]">
                    Active Pass Detected: {wallet.planLabel} ({wallet.creditsRemaining} credits
                    remaining)
                  </p>
                  <p className="text-xs text-zinc-300 mt-0.5">
                    Reveal {result.e164} right now with 1 credit (no payment modal needed).
                  </p>
                </div>
                <button
                  type="button"
                  disabled={verifyingPayment}
                  onClick={onUseCreditUnlock}
                  className="liquid-glass-blue px-5 py-2.5 rounded-xl text-white font-semibold text-xs sm:text-sm cursor-pointer shrink-0 disabled:opacity-50"
                >
                  {verifyingPayment ? "Unlocking..." : "Unlock with 1 Credit"}
                </button>
              </div>
            )}

            {/* Side-by-Side Pass Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-left">
              {/* Standard Pass ($7.95 · 4 Credits) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPlan("single")}
                onKeyDown={(e) => e.key === "Enter" && setSelectedPlan("single")}
                className={[
                  "rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer",
                  selectedPlan === "single"
                    ? "bg-[#1b1e27] border-[#8aa5d6]/50 shadow-lg shadow-black/50"
                    : "bg-[#141519] border-white/[0.08] hover:border-white/[0.18]",
                ].join(" ")}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300">
                      Standard Pass
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.06] text-zinc-300 border border-white/[0.08] tabular-nums">
                      ~$1.99 / lookup
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      $7.95
                    </span>
                    <span className="text-xs font-semibold text-[#8aa5d6]">
                      one-time · 4 full credits
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    Ideal for checking a couple of unknown callers, texts, or profiles with zero
                    recurring charges.
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-zinc-300 border-t border-white/[0.06] pt-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                      <span>Unlocks {result.e164} + 3 extra report credits</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                      <span>Public social media profiles, associated name & linked emails</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                      <span>Never auto-renews into a monthly bill</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={checkoutOpening !== null || verifyingPayment}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPaddleCheckout("single");
                  }}
                  className={[
                    "mt-6 w-full py-3.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50",
                    selectedPlan === "single"
                      ? "liquid-glass-blue text-white"
                      : "liquid-glass-pill text-zinc-200 hover:text-white",
                  ].join(" ")}
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {checkoutOpening === "single"
                      ? "Opening Secure Checkout..."
                      : "Unlock Now · Standard ($7.95)"}
                  </span>
                </button>
              </div>

              {/* Premium Pass ($15.95 · 12 Credits) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPlan("pro")}
                onKeyDown={(e) => e.key === "Enter" && setSelectedPlan("pro")}
                className={[
                  "relative rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer",
                  selectedPlan === "pro"
                    ? "bg-[#1b1f2b] border-[#8aa5d6]/55 shadow-xl shadow-black/60"
                    : "bg-[#141519] border-white/[0.08] hover:border-white/[0.18]",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#9cb6e0]">
                    Premium Pass
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#4d6fa9]/16 text-[#c7daf5] border border-[#8aa5d6]/30 tabular-nums">
                    Best Value · $1.33 / lookup
                  </span>
                </div>

                <div>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      $15.95
                    </span>
                    <span className="text-xs font-semibold text-[#8aa5d6]">
                      one-time · 12 full credits
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                    Save 33% per report vs. Standard Pass. Built for dating checks, marketplace
                    vetting, and ongoing number screening.
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-slate-200 border-t border-white/[0.08] pt-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                      <span>Unlocks {result.e164} + 11 extra report credits</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                      <span>3x more lookups for only $8.00 more</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                      <span>
                        Public social media profiles, full VoIP forensics & instant reveal
                      </span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={checkoutOpening !== null || verifyingPayment}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPaddleCheckout("pro");
                  }}
                  className="mt-6 numora-premium-btn w-full py-3.5 px-4 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-[#e6cfa4]" />
                  <span>
                    {checkoutOpening === "pro"
                      ? "Opening Secure Checkout..."
                      : verifyingPayment
                      ? "Verifying Payment..."
                      : "Unlock Now · Premium ($15.95)"}
                  </span>
                </button>
              </div>
            </div>

            {/* Quick Comparison Strip */}
            <div className="rounded-xl bg-[#141519] border border-white/[0.07] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-zinc-400">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <span>
                  <strong className="text-slate-200">Standard ($7.95):</strong> 4 credits (~$1.99
                  each)
                </span>
                <span>
                  <strong className="text-[#9cb6e0]">Premium ($15.95):</strong> 12 credits (~$1.33
                  each · 33% lower cost per lookup)
                </span>
              </div>
              <span className="text-zinc-400">Single charge via Paddle · No subscription</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
