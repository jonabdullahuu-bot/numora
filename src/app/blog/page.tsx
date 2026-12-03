import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "../../data/blogPosts";
import { SiteHeader, SiteFooter } from "../../components/SiteChrome";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://numoralookup.com";

export const metadata: Metadata = {
  title: "Reverse Phone Lookup & Scam Prevention Blog (2026) | NumoraLookup",
  description:
    "2026 guides on finding social media accounts by phone number, spotting Google Voice & TextNow VoIP burners, verifying unknown callers, and reverse phone lookup privacy.",
  keywords: [
    "reverse phone lookup blog",
    "voip burner phone scam guide",
    "find social media by phone number guide",
    "carrier lookup guides",
    "phone scam prevention 2026",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Reverse Phone Lookup & Scam Prevention Blog | NumoraLookup",
    description:
      "Actionable guides on phone-to-social discovery, VoIP burner detection, carrier forensics, and caller safety.",
    url: `${siteUrl}/blog`,
    siteName: "NumoraLookup",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reverse Phone Lookup & Scam Prevention Blog | NumoraLookup",
    description:
      "Actionable guides on phone-to-social discovery, VoIP burner detection, carrier forensics, and caller safety.",
  },
};

export default function BlogIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "NumoraLookup Phone Intelligence & Scam Prevention Blog",
    description:
      "Guides on finding social media accounts by phone number, detecting VoIP burner numbers, carrier forensics, and caller privacy.",
    url: `${siteUrl}/blog`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: BLOG_POSTS.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${siteUrl}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-numora-grid text-slate-100">
      <SiteHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-up">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
        />

        <header className="text-center max-w-2xl mx-auto mb-14 animate-fade-up">
          <span className="inline-block rounded-full bg-[#4d6fa9]/10 border border-[#8aa5d6]/30 px-3 py-1 text-xs font-medium text-[#8aa5d6] mb-4">
            Phone Intelligence & Scam Prevention
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Verify Unknown Numbers Before You Trust Them
          </h1>
          <p className="text-base sm:text-lg text-zinc-400">
            In-depth 2026 guides on social media discovery, carrier forensics, VoIP burner
            detection, and caller privacy.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 animate-fade-up-1">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#1b1d23]/70 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#8aa5d6]/50 hover:shadow-xl hover:shadow-blue-950/30 numora-card"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-zinc-400 mb-3">
                  <span className="rounded-md bg-slate-800 px-2.5 py-1 font-medium text-[#8aa5d6]">
                    {post.category}
                  </span>
                  <span>{post.readTime}</span>
                  <span>·</span>
                  <time dateTime={post.updatedAt}>Updated {post.updatedAt}</time>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#8aa5d6] transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                  {post.description}
                </p>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-sm font-semibold text-[#8aa5d6] group-hover:translate-x-1 transition-transform"
              >
                Read full guide →
              </Link>
            </article>
          ))}
        </section>

        <section className="mt-12 sm:mt-16 rounded-2xl border border-[#8aa5d6]/30 bg-[#1b1d23] p-6 sm:p-10 text-center animate-fade-up-1 numora-card">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Have a Suspicious Number Right Now?
          </h2>
          <p className="text-zinc-300 max-w-xl mx-auto mb-6 text-sm sm:text-base">
            Check public social media profiles, carrier ownership, VoIP burner status, and live
            activity telemetry across 190+ countries—without notifying the owner.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-block rounded-xl bg-[#4d6fa9] px-6 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#5c7cb0] transition-all duration-200 hover:scale-[1.02] numora-btn"
            >
              Reverse Phone Lookup →
            </Link>
            <Link
              href="/social-media-lookup"
              className="inline-block rounded-xl border border-white/[0.14] bg-white/[0.04] px-6 py-3.5 text-sm sm:text-base font-semibold text-zinc-100 hover:border-[#8aa5d6]/50 hover:text-white transition-all duration-200"
            >
              Social Media Lookup →
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}