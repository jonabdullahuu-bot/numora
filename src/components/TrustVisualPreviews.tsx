"use client";

import React from "react";

export function CarrierRoutingPreview() {
  return (
    <div className="relative w-full h-full min-h-[250px] sm:min-h-[270px] bg-[#111318] p-4 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
      {/* Subtle radial & grid atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(138,165,214,0.14),transparent_60%)]"
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-[#9cb6e0]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8aa5d6]" />
          Live E.164 Switch Query
        </span>
        <span className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300">
          LNP Porting Checked
        </span>
      </div>

      {/* Main routing pipeline card */}
      <div className="relative z-10 my-3 rounded-2xl bg-[#171921] border border-white/[0.09] p-3.5 sm:p-4 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2.5">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Canonical Target
            </p>
            <p className="text-sm sm:text-base font-mono font-bold text-white tabular-nums">
              +1 (415) 890-4412
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#4d6fa9]/18 border border-[#8aa5d6]/30 text-[11px] font-semibold text-[#c7daf5]">
            <svg className="w-3 h-3 text-[#8aa5d6]" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5l3.5 3.5 7.5-8" />
            </svg>
            Physical Mobile SIM
          </span>
        </div>

        {/* 3-step telecom hop grid */}
        <div className="grid grid-cols-3 gap-2 text-left">
          <div className="rounded-xl bg-[#12141a] border border-white/[0.06] p-2.5">
            <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-500">
              Active Carrier
            </span>
            <span className="mt-1 block text-xs font-semibold text-white truncate">
              T-Mobile USA
            </span>
          </div>
          <div className="rounded-xl bg-[#12141a] border border-white/[0.06] p-2.5">
            <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-500">
              Line Class
            </span>
            <span className="mt-1 block text-xs font-semibold text-[#9cb6e0] truncate">
              Postpaid Wireless
            </span>
          </div>
          <div className="rounded-xl bg-[#12141a] border border-white/[0.06] p-2.5">
            <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-500">
              VoIP Gateway
            </span>
            <span className="mt-1 block text-xs font-semibold text-emerald-400 truncate">
              None Detected
            </span>
          </div>
        </div>
      </div>

      {/* Bottom reachability bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 text-[11px]">
        <span className="text-zinc-400 font-medium">Reachability Index</span>
        <div className="flex-1 max-w-[160px] h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
          <div className="h-full w-[92%] rounded-full bg-[#8aa5d6]" />
        </div>
        <span className="font-mono font-semibold text-white tabular-nums">92 / 100</span>
      </div>
    </div>
  );
}

export function DatingSafetyPreview() {
  return (
    <div className="relative w-full h-full min-h-[245px] bg-[#111318] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,63,94,0.12),transparent_58%)]"
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
        <span className="text-zinc-400">Inbound Match Screening</span>
        <span className="px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 font-semibold">
          High Risk · Burner
        </span>
      </div>

      {/* Main screening verdict card */}
      <div className="relative z-10 my-3 rounded-2xl bg-[#171921] border border-white/[0.09] p-3.5 shadow-xl space-y-2.5">
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-2">
          <span className="font-mono text-sm font-bold text-white tabular-nums">
            +1 (646) 555-0194
          </span>
          <span className="text-[10px] font-mono text-[#dfc087] bg-[#cfa058]/15 border border-[#cfa058]/30 px-2 py-0.5 rounded-full">
            Non-Fixed VoIP
          </span>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-400">Upstream Provider</span>
            <span className="font-semibold text-rose-300 truncate">TextNow / Bandwidth</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-400">Public Social Graph</span>
            <span className="font-semibold text-zinc-200">0 Linked Profiles</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-400">Live Activity Score</span>
            <span className="font-mono font-semibold text-[#dfc087] tabular-nums">18 / 100</span>
          </div>
        </div>
      </div>

      {/* Bottom reassurance strip */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          Verify via video before meeting
        </span>
        <span className="font-mono text-[10px] text-zinc-500">Passive · 1.4s</span>
      </div>
    </div>
  );
}

export function PrivacyOptOutPreview() {
  return (
    <div className="relative w-full h-full min-h-[245px] bg-[#111318] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(138,165,214,0.14),transparent_60%)]"
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
        <span className="text-zinc-400">Privacy & Suppression Vault</span>
        <span className="px-2 py-0.5 rounded-full bg-[#4d6fa9]/16 border border-[#8aa5d6]/30 text-[#b7cceb] font-semibold">
          Non-FCRA Compliant
        </span>
      </div>

      {/* Main privacy control panel */}
      <div className="relative z-10 my-3 rounded-2xl bg-[#171921] border border-white/[0.09] p-3.5 shadow-xl space-y-2.5">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#12141a] border border-white/[0.06] px-3 py-2">
          <div>
            <p className="text-xs font-semibold text-white">Target Owner Alerts</p>
            <p className="text-[10px] text-zinc-400">Zero texts, calls, or pings sent</p>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
            0 Alerts
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#12141a] border border-white/[0.06] px-3 py-2">
          <div>
            <p className="text-xs font-semibold text-white">Self-Service Opt-Out</p>
            <p className="text-[10px] text-zinc-400">Suppress number from lookup results</p>
          </div>
          <div
            aria-hidden="true"
            className="w-9 h-5 rounded-full bg-[#4d6fa9] border border-[#8aa5d6]/50 p-0.5 flex items-center justify-end shrink-0"
          >
            <span className="w-3.5 h-3.5 rounded-full bg-white shadow" />
          </div>
        </div>
      </div>

      {/* Bottom compliance pills */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-zinc-400">
        <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07]">
          Silent Queries
        </span>
        <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07]">
          No Recurring Traps
        </span>
        <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07]">
          Instant Removal
        </span>
      </div>
    </div>
  );
}

export function SimVsVoipPreview() {
  return (
    <div className="relative w-full h-full min-h-[245px] bg-[#111318] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(138,165,214,0.12),transparent_62%)]"
      />

      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400">
        <span>Line-Type Classifier</span>
        <span className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300">
          SIM vs. Virtual Cloud
        </span>
      </div>

      <div className="relative z-10 my-3 grid grid-cols-2 gap-2.5 text-left">
        {/* Hardware SIM Card */}
        <div className="rounded-2xl bg-[#171921] border border-[#8aa5d6]/30 p-3 space-y-2 shadow-lg">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#9cb6e0] font-semibold">
              Mobile SIM
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <p className="text-xs sm:text-sm font-semibold text-white truncate">Verizon Wireless</p>
          <div className="space-y-1 text-[10px] text-zinc-400 border-t border-white/[0.06] pt-2">
            <div className="flex justify-between gap-1">
              <span>Hardware</span>
              <span className="text-zinc-200 font-medium">SIM / eSIM</span>
            </div>
            <div className="flex justify-between gap-1">
              <span>Billing</span>
              <span className="text-emerald-300 font-medium">Postpaid</span>
            </div>
          </div>
        </div>

        {/* Non-Fixed VoIP Card */}
        <div className="rounded-2xl bg-[#171921] border border-[#b89b6a]/35 p-3 space-y-2 shadow-lg">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#dfc598] font-semibold">
              Non-Fixed VoIP
            </span>
            <span className="w-2 h-2 rounded-full bg-[#cfa058]" />
          </div>
          <p className="text-xs sm:text-sm font-semibold text-white truncate">TextNow / CLEC</p>
          <div className="space-y-1 text-[10px] text-zinc-400 border-t border-white/[0.06] pt-2">
            <div className="flex justify-between gap-1">
              <span>Hardware</span>
              <span className="text-[#dfc598] font-medium">None (App)</span>
            </div>
            <div className="flex justify-between gap-1">
              <span>Risk</span>
              <span className="text-rose-300 font-medium">Burner Flag</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>Detects Google Voice, TextNow, Twilio & Bandwidth</span>
        <span className="text-[#9cb6e0]">Live</span>
      </div>
    </div>
  );
}

export function GlobalPassiveRoutingPreview() {
  const routes = [
    { prefix: "+1", region: "United States", carrier: "AT&T Mobility", type: "Mobile" },
    { prefix: "+44", region: "United Kingdom", carrier: "Vodafone UK", type: "Mobile" },
    { prefix: "+49", region: "Germany", carrier: "Telekom DE", type: "Mobile" },
    { prefix: "+1", region: "VoIP Gateway", carrier: "Bandwidth CLEC", type: "VoIP" },
  ];

  return (
    <div className="relative w-full h-full min-h-[245px] bg-[#111318] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(138,165,214,0.14),transparent_60%)]"
      />

      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
        <span className="text-zinc-400">Global E.164 Registry</span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">
          0 Alerts Sent
        </span>
      </div>

      <div className="relative z-10 my-3 rounded-2xl bg-[#171921] border border-white/[0.09] divide-y divide-white/[0.06] overflow-hidden shadow-xl">
        {routes.map((r) => (
          <div
            key={r.region}
            className="px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono font-semibold text-[#9cb6e0] w-8 shrink-0">
                {r.prefix}
              </span>
              <span className="text-zinc-200 font-medium truncate">{r.region}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline text-zinc-400 text-[10px]">{r.carrier}</span>
              <span
                className={
                  r.type === "VoIP"
                    ? "px-1.5 py-0.5 rounded bg-[#b89b6a]/18 border border-[#b89b6a]/35 text-[#dfc598] font-mono text-[9px]"
                    : "px-1.5 py-0.5 rounded bg-[#4d6fa9]/16 border border-[#8aa5d6]/30 text-[#b7cceb] font-mono text-[9px]"
                }
              >
                {r.type}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>190+ Countries · Passive SS7 / LNP Lookup</span>
        <span className="text-zinc-300">Silent Mode</span>
      </div>
    </div>
  );
}

export function WrongNumberInterceptorPreview() {
  return (
    <div className="relative w-full h-full min-h-[265px] sm:min-h-[290px] bg-[#111318] p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(207,160,88,0.14),transparent_58%)]"
      />

      {/* Top header */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
        <span className="inline-flex items-center gap-1.5 text-[#dfc598]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#cfa058]" />
          SMS Burner Pattern Intercepted
        </span>
        <span className="px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 font-semibold">
          Risk Score: 89 / 100
        </span>
      </div>

      {/* Incoming wrong-number message + forensic callout */}
      <div className="relative z-10 my-4 space-y-3">
        {/* Simulated inbound SMS bubble */}
        <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-[#1a1d26] border border-white/[0.09] px-4 py-3 shadow-lg">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-mono text-[11px] font-semibold text-zinc-300 tabular-nums">
              +1 (213) 555-0183
            </span>
            <span className="text-[10px] text-zinc-500">SMS · Just now</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
            “Hey David, are we still meeting at the golf club tomorrow afternoon?”
          </p>
        </div>

        {/* NumoraLookup forensic verdict bar */}
        <div className="rounded-2xl bg-[#161820] border border-[#b89b6a]/40 p-3.5 shadow-xl space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#e6cfa4]">
              NumoraLookup Verdict · Disposable VoIP Burner
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#b89b6a]/18 border border-[#b89b6a]/35 text-[#dfc598]">
              Do Not Reply
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div className="rounded-lg bg-[#111318] border border-white/[0.06] px-2.5 py-1.5">
              <span className="block text-zinc-500 font-mono">Gateway</span>
              <span className="font-semibold text-white truncate block">Bandwidth CLEC</span>
            </div>
            <div className="rounded-lg bg-[#111318] border border-white/[0.06] px-2.5 py-1.5">
              <span className="block text-zinc-500 font-mono">SIM Binding</span>
              <span className="font-semibold text-rose-300 truncate block">None (Virtual)</span>
            </div>
            <div className="rounded-lg bg-[#111318] border border-white/[0.06] px-2.5 py-1.5">
              <span className="block text-zinc-500 font-mono">Social Graph</span>
              <span className="font-semibold text-zinc-300 truncate block">0 Matches</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>Matches known pig-butchering & wrong-number VoIP blocks</span>
        <span className="text-[#9cb6e0]">Passive Check</span>
      </div>
    </div>
  );
}

export function ZeroAlertAuditPreview() {
  return (
    <div className="relative w-full min-h-[164px] bg-[#111318] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(138,165,214,0.13),transparent_62%)]"
      />
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
        <span className="text-zinc-400">Privacy Audit Log</span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">
          100% Passive
        </span>
      </div>

      <div className="relative z-10 mt-3 space-y-2">
        <div className="flex items-center justify-between rounded-xl bg-[#171921] border border-white/[0.08] px-3 py-2 text-xs">
          <span className="text-zinc-300">Target Phone Notifications</span>
          <span className="font-mono font-semibold text-emerald-300">0 Sent</span>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-[#171921] border border-white/[0.08] px-3 py-2 text-xs">
          <span className="text-zinc-300">Opt-Out Registry Status</span>
          <span className="font-mono font-semibold text-[#9cb6e0]">Instant Self-Serve</span>
        </div>
      </div>
    </div>
  );
}

export function OneTimePassReceiptPreview() {
  return (
    <div className="relative w-full min-h-[164px] bg-[#111318] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(138,165,214,0.14),transparent_62%)]"
      />
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
        <span className="text-zinc-400">Pass Billing Summary</span>
        <span className="px-2 py-0.5 rounded-full bg-[#4d6fa9]/16 border border-[#8aa5d6]/30 text-[#b7cceb] font-semibold">
          No Auto-Renew
        </span>
      </div>

      <div className="relative z-10 mt-3 rounded-xl bg-[#171921] border border-white/[0.09] p-3 space-y-2">
        <div className="flex items-baseline justify-between gap-2 border-b border-white/[0.06] pb-2">
          <div>
            <p className="text-xs font-semibold text-white">Standard Pass · 4 Credits</p>
            <p className="text-[10px] text-zinc-400">Reopen unlocked reports anytime</p>
          </div>
          <span className="font-mono text-base font-bold text-white tabular-nums">$7.95</span>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-zinc-400">Monthly Subscription</span>
          <span className="text-emerald-300 font-semibold">$0.00 / mo</span>
        </div>
      </div>
    </div>
  );
}
