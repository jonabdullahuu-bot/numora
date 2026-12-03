import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "../../../data/blogPosts";
import { SiteHeader, SiteFooter } from "../../../components/SiteChrome";

type Props = {
  params: Promise<{ slug: string }>;
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://numoralookup.com";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found | NumoraLookup" };

  const canonicalUrl = `${siteUrl}/blog/${post.slug}`;

  return {
    title: `${post.metaTitle} | NumoraLookup`,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url: canonicalUrl,
      siteName: "NumoraLookup",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category,
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const curatedRelated = post.relatedSlugs
    .map((s) => BLOG_POSTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedPosts =
    curatedRelated.length >= 4
      ? curatedRelated.slice(0, 4)
      : BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 4);

  const wordCount = [
    post.title,
    post.description,
    ...post.keyTakeaways,
    ...post.sections.flatMap((s) => [s.heading, ...s.body]),
    ...post.faqs.flatMap((f) => [f.question, f.answer]),
  ]
    .join(" ")
    .trim()
    .split(/\s+/).length;

  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: articleUrl },
    ],
  };

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: articleUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    wordCount,
    inLanguage: "en-US",
    author: {
      "@type": "Organization",
      name: "NumoraLookup Editorial Team",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "NumoraLookup",
      url: siteUrl,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const primaryCtaHref = post.ctaType === "social" ? "/social-media-lookup" : "/";
  const primaryCtaLabel =
    post.ctaType === "social" ? "Find Social Profiles →" : "Run Phone Lookup →";

  return (
    <div className="min-h-screen w-full flex flex-col bg-numora-grid text-slate-100">
      <SiteHeader />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 animate-fade-up">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400 mb-8 pb-4 border-b border-white/[0.09]"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-[#8aa5d6] truncate max-w-[200px] sm:max-w-xs">
            {post.category}
          </span>
        </nav>

        <article className="animate-fade-up">
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-zinc-400 mb-3">
              <span className="rounded-md bg-[#4d6fa9]/10 border border-[#8aa5d6]/30 px-2.5 py-0.5 text-[#8aa5d6] font-medium">
                {post.category}
              </span>
              <span>{post.readTime}</span>
              <span>·</span>
              <time dateTime={post.updatedAt}>Updated {post.updatedAt}</time>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              {post.title}
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              {post.description}
            </p>
          </header>

          {/* Key Takeaways Box (Featured Snippet & AI Overview Optimization) */}
          {post.keyTakeaways.length > 0 && (
            <aside className="mb-8 rounded-2xl border border-[#8aa5d6]/25 bg-[#16181e]/90 p-5 sm:p-6 space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#9cb6e0]">
                Key Takeaways
              </p>
              <ul className="space-y-2 text-sm text-zinc-200 list-disc pl-5 leading-relaxed">
                {post.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </aside>
          )}

          {/* Table of Contents (Jump Links for SERP Sitelinks) */}
          {post.sections.length > 1 && (
            <nav
              aria-label="Table of contents"
              className="mb-8 rounded-2xl border border-white/[0.08] bg-[#1b1d23]/60 p-5 space-y-2.5"
            >
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
                In This Guide
              </p>
              <ol className="space-y-1.5 text-sm text-[#9cb6e0] list-decimal pl-5">
                {post.sections.map((section) => {
                  const id = slugifyHeading(section.heading);
                  return (
                    <li key={id}>
                      <a href={`#${id}`} className="hover:text-white transition-colors">
                        {section.heading}
                      </a>
                    </li>
                  );
                })}
                {post.faqs.length > 0 && (
                  <li>
                    <a href="#faq" className="hover:text-white transition-colors">
                      Frequently Asked Questions
                    </a>
                  </li>
                )}
              </ol>
            </nav>
          )}

          {/* Top Action CTA */}
          <div className="my-8 rounded-2xl border border-[#8aa5d6]/30 bg-[#1b1d23]/90 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 numora-card">
            <div>
              <p className="text-sm font-bold text-white">
                Need to verify a phone number or uncover linked social profiles right now?
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                100% passive lookup across 190+ countries — one-time passes, zero recurring
                billing, owner never notified.
              </p>
            </div>
            <Link
              href={primaryCtaHref}
              className="w-full sm:w-auto text-center rounded-xl bg-[#4d6fa9] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#5c7cb0] transition-all shrink-0 numora-btn"
            >
              {primaryCtaLabel}
            </Link>
          </div>

          <div className="space-y-9 text-zinc-300 leading-relaxed text-base sm:text-[17px]">
            {post.sections.map((section) => {
              const id = slugifyHeading(section.heading);
              return (
                <section key={id} id={id} className="scroll-mt-24">
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.body.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Internal Site Tools Strip */}
          <div className="mt-10 rounded-2xl border border-white/[0.09] bg-[#141519] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-bold text-white">Explore NumoraLookup Tools</p>
              <p className="text-xs text-zinc-400">
                Run a reverse lookup, check public social footprints, view one-time pass pricing, or
                manage privacy suppression.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold shrink-0">
              <Link
                href="/"
                className="px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-200 transition"
              >
                Phone Lookup
              </Link>
              <Link
                href="/social-media-lookup"
                className="px-3.5 py-2 rounded-lg bg-[#4d6fa9]/20 hover:bg-[#4d6fa9]/30 border border-[#8aa5d6]/35 text-[#c7daf5] transition"
              >
                Social Lookup
              </Link>
              <Link
                href="/pricing"
                className="px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-200 transition"
              >
                One-Time Passes
              </Link>
              <Link
                href="/opt-out"
                className="px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-200 transition"
              >
                Privacy Opt-Out
              </Link>
            </div>
          </div>

          {post.faqs.length > 0 && (
            <section
              id="faq"
              className="mt-12 pt-8 border-t border-white/[0.09] scroll-mt-24 animate-fade-up-1"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {post.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-white/[0.09] bg-[#1b1d23]/60 p-5 numora-card"
                  >
                    <h3 className="font-semibold text-white mb-2">{faq.question}</h3>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>

        <section className="mt-14 pt-8 border-t border-white/[0.09] animate-fade-up-1">
          <h2 className="text-lg font-bold text-white mb-4">Related Safety & Carrier Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="rounded-xl border border-white/[0.09] bg-[#1b1d23]/50 p-4 hover:border-[#8aa5d6]/40 transition-all numora-card"
              >
                <span className="text-xs text-[#8aa5d6] font-medium">{rel.category}</span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-1">{rel.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}