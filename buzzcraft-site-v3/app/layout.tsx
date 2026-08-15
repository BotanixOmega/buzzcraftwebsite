import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/spline-sans-mono";
import "./globals.css";
import Header from "@/components/Header";
import { Footer } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "BuzzCraft — Growth Systems Agency, Johannesburg",
    template: "%s — BuzzCraft",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "growth systems agency",
    "Johannesburg marketing agency",
    "SEO South Africa",
    "AI search optimisation",
    "conversion optimisation",
    "WhatsApp lead systems",
  ],
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "BuzzCraft — Growth Systems Agency, Johannesburg",
    description: site.description,
    images: [
      {
        url: "/brand/og.jpg",
        width: 1200,
        height: 630,
        alt: "BuzzCraft — Crafting Buzz. Creating Impact.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BuzzCraft — Growth Systems Agency, Johannesburg",
    description: site.description,
    images: ["/brand/og.jpg"],
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  description: site.description,
  email: site.email,
  telephone: `+${site.whatsapp.e164}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.countryCode,
  },
  areaServed: "South Africa",
  founder: { "@type": "Person", name: site.founder.name },
  knowsAbout: [
    "Search engine optimisation",
    "Local SEO",
    "Answer engine optimisation",
    "Generative engine optimisation",
    "Conversion rate optimisation",
    "Marketing automation",
    "Web development",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
