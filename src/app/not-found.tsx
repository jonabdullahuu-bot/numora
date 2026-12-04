import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";

// Override the root layout's homepage canonical so 404 pages don't
// point Google at "/" (mixed signals alongside the noindex tag).
export const metadata: Metadata = {
  title: "Page Not Found",
  alternates: {
    canonical: null,
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-numora-grid text-slate-200">
      <SiteHeader />
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-sm font-semibold text-[#8aa5d6]">404</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-white">Page not found</h1>
        <p className="mt-4 max-w-md text-zinc-400">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          <Link
            href="/"
            className="rounded-xl bg-[#4d6fa9] px-5 py-2.5 text-white hover:bg-[#5c7cb0] transition-all numora-btn"
          >
            Run a Phone Lookup
          </Link>
          <Link
            href="/blog"
            className="rounded-xl border border-white/[0.1] bg-white/[0.05] px-5 py-2.5 text-zinc-200 hover:bg-white/[0.1] transition"
          >
            Read the Blog
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
