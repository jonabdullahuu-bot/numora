import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "../../components/SiteChrome";
import SocialLookupClient from "../../components/SocialLookupClient";
import {
  CheckCircle2,
  ShieldCheck,
  UserSearch,
  Lock,
  ArrowRight,
} from "@/components/NumoraIcons";

export const metadata: Metadata = {
  title: "Find Social Media Accounts by Phone Number | NumoraLookup",
  description:
    "Search any phone number across 190+ countries to uncover publicly indexed social media profiles (LinkedIn, Facebook, X/Twitter, GitHub), associated names, and linked emails with a one-time pass.",
  keywords: [
    "find social media accounts by phone number",
    "reverse phone lookup social media",
    "search social media by phone number",
    "find linkedin by phone number",
    "find facebook by phone number",
    "social catfish alternative no subscription",
  ],
  alternates: {
    canonical: "/social-media-lookup",
  },
  openGraph: {
    title: "Find Social Media Accounts by Phone Number | NumoraLookup",
    description:
      "Discover publicly indexed LinkedIn, Facebook, X/Twitter, and GitHub profiles linked to a phone number. One-time passes, zero monthly subscriptions.",
    url: "https://numoralookup.com/social-media-lookup",
    type: "website",
  },
};

const SOCIAL_FAQS = [
  {
    q: "How can I find social media accounts linked to a phone number?",
    a: "Enter the phone number with its country code into NumoraLookup. Our engine verifies the line first, then checks global public identity and workforce indexes to surface matched LinkedIn, Facebook, X/Twitter, and GitHub profiles, associated names, and linked email addresses when you unlock the dossier.",
  },
  {
    q: "Which social media platforms does NumoraLookup check?",
    a: "NumoraLookup surfaces publicly indexed profiles across major networks including LinkedIn, Facebook, X (Twitter), GitHub, and additional public web handles associated with the phone record.",
  },
  {
    q: "Will the person know I searched their phone number for social profiles?",
    a: "No. Every lookup runs passively against indexed public records and carrier metadata. No text message, friend request, call, or notification is ever sent to the target phone number.",
  },
  {
    q: "Why do some phone numbers show zero social media profiles?",
    a: "Disposable VoIP burner numbers (such as TextNow or Google Voice), newly issued prepaid SIM cards, and numbers kept strictly private often have no publicly indexed social media footprint—which is itself a helpful signal when vetting unknown callers.",
  },
];

export default function SocialMediaLookupPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "NumoraLookup Social Media Phone Search",
        url: "https://numoralookup.com/social-media-lookup",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        description:
          "Reverse phone lookup tool to discover publicly indexed social media profiles, associated names, and linked emails without a monthly subscription.",
        offers: {
          "@type": "Offer",
          price: "7.95",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: SOCIAL_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-numora-grid text-slate-100">
      <SiteHeader />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14 animate-fade-up">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Hero Section */}
        <section className="text-center space-y-6">
          <div className="max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/30 text-[#9cb6e0] text-xs font-semibold">
            <UserSearch className="w-3.5 h-3.5" />
            <span>Reverse Phone to Social Profile Discovery</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            Find Social Media Accounts by Phone Number
          </h1>

          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Paste any international phone number to uncover publicly indexed{" "}
            <strong className="text-white">LinkedIn, Facebook, X/Twitter, and GitHub</strong>{" "}
            profiles, associated names, and linked emails — without notifying the owner or
            getting locked into a monthly subscription.
          </p>

          {/* Supported Platform Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {[
              "LinkedIn",
              "Facebook",
              "Instagram",
              "X / Twitter",
              "TikTok",
              "GitHub",
              "+10 More Networks",
            ].map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-[#1b1d23] border border-white/[0.1] text-zinc-200"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6]" />
                <span>{badge}</span>
              </span>
            ))}
          </div>

          </div>
          <SocialLookupClient />
        </section>

        {/* How It Works */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              step: "01",
              title: "Enter Any Number",
              desc: "Select the country prefix and paste a phone number from a dating match, text message, or marketplace buyer.",
            },
            {
              step: "02",
              title: "Scan Public Identity Graphs",
              desc: "NumoraLookup checks carrier routing upfront and queries public identity indexes for matched social URLs, names, and emails.",
            },
            {
              step: "03",
              title: "Unlock With a One-Time Pass",
              desc: "Pay once ($7.95 for 4 reports or $15.95 for 12). No recurring monthly billing, no hidden trials, and zero target notifications.",
            },
          ].map((card) => (
            <div
              key={card.step}
              className="rounded-3xl bg-[#1b1d23] border border-white/[0.08] apple-card p-6 space-y-2.5"
            >
              <span className="text-xs font-mono font-bold text-[#8aa5d6]">STEP {card.step}</span>
              <h2 className="text-lg font-bold text-white">{card.title}</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </section>

        {/* One-Time Pass vs. Subscription Comparison */}
        <section className="rounded-3xl bg-[#1b1d23] border border-white/[0.09] apple-card p-6 sm:p-8 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8aa5d6]">
              Transparent Pricing Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              NumoraLookup vs. Monthly Social Lookup Subscriptions
            </h2>
            <p className="text-sm text-zinc-400">
              Most reverse social lookup sites lure you in with a $1 trial and quietly bill $28 to
              $40 every month. NumoraLookup uses simple one-time credit passes.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/[0.1] text-zinc-400 font-mono text-[11px] uppercase">
                  <th className="py-3 pr-4">Feature</th>
                  <th className="py-3 px-4 text-[#9cb6e0]">NumoraLookup Pass</th>
                  <th className="py-3 pl-4">Subscription Sites (Social Catfish / Spokeo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-zinc-200">
                <tr>
                  <td className="py-3.5 pr-4 font-medium">Billing Model</td>
                  <td className="py-3.5 px-4 font-semibold text-white">One-Time Payment ($7.95)</td>
                  <td className="py-3.5 pl-4 text-zinc-400">$28–$40+/mo auto-renewing</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium">Public Social Profiles</td>
                  <td className="py-3.5 px-4 text-[#9cb6e0]">LinkedIn, Facebook, X, GitHub</td>
                  <td className="py-3.5 pl-4 text-zinc-400">Gated behind recurring plan</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium">International Coverage</td>
                  <td className="py-3.5 px-4">190+ Country Codes</td>
                  <td className="py-3.5 pl-4 text-zinc-400">Mostly US-only records</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium">Account & Cancellation</td>
                  <td className="py-3.5 px-4">No signup or cancellation needed</td>
                  <td className="py-3.5 pl-4 text-zinc-400">Account required to cancel</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-1">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs sm:text-sm transition"
            >
              <Lock className="w-4 h-4" />
              <span>Compare One-Time Passes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SOCIAL_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-[#1b1d23] border border-white/[0.08] apple-card p-5 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-white">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 flex items-start gap-3 text-xs text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-[#8aa5d6] shrink-0 mt-0.5" />
          <p>
            <strong className="text-slate-200">Privacy & Non-FCRA Notice:</strong> NumoraLookup
            surfaces publicly indexed information for personal safety and informational verification
            only. Anyone can remove their number anytime via our{" "}
            <Link href="/opt-out" className="text-[#8aa5d6] underline">
              self-serve Opt-Out registry
            </Link>
            .
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
