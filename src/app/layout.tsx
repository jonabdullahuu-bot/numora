import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-custom",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-custom",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://numoralookup.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "NumoraLookup - Reverse Phone Lookup, Social Media Profiles & VoIP Detector",
    template: "%s | NumoraLookup",
  },
  description: "Run a private reverse phone lookup across 190+ countries. Discover publicly indexed social media profiles (LinkedIn, Facebook, X, GitHub), associated names, linked emails, carrier routing, and VoIP burner signals.",
  keywords: [
    "NumoraLookup",
    "reverse phone lookup",
    "phone number lookup",
    "who called me",
    "scammer phone number lookup",
    "voip number checker",
    "google voice lookup",
    "carrier lookup",
    "check unknown number",
    "catfish phone number check",
    "international phone lookup",
    "spam caller check",
  ],
  icons: {
    icon: "/logo.jpg?v=2",
    shortcut: "/logo.jpg?v=2",
    apple: "/logo.jpg?v=2",
  },
  openGraph: {
    title: "NumoraLookup | Instant VoIP, Carrier & Scam Phone Lookup (No Subscription)",
    description: "Run a private reverse phone lookup across 190+ countries. Discover publicly indexed social media profiles (LinkedIn, Facebook, X, GitHub), associated names, linked emails, carrier routing, and VoIP burner signals.",
    url: "/",
    siteName: "NumoraLookup",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NumoraLookup | Instant VoIP & Carrier Phone Lookup",
    description: "Run a private reverse phone lookup across 190+ countries. Discover publicly indexed social media profiles (LinkedIn, Facebook, X, GitHub), associated names, linked emails, carrier routing, and VoIP burner signals.",
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "NumoraLookup",
      url: siteUrl,
      logo: `${siteUrl}/logo.jpg?v=2`,
      email: "support@numoralookup.com",
      sameAs: [
      "https://www.quora.com/profile/Numora-Lookup",
        "https://x.com/NumoraLookup",
        "https://www.youtube.com/@NumoraLookup",
        "https://www.tiktok.com/@numoralookup",
        "https://www.instagram.com/numoralookup/",
        "https://www.facebook.com/profile.php?id=61596552735679",
        "https://medium.com/@numoralookup",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "NumoraLookup",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
