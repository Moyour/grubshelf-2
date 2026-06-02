import type { Metadata } from "next";
import { IBM_Plex_Mono, Outfit, Patrick_Hand } from "next/font/google";
import Script from "next/script";

import { marketingFaqsToJsonLd } from "@/lib/marketing-faqs";

import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-outfit",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-mono",
});

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-patrick-hand",
});

function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      new URL(raw);
      return raw;
    } catch {
      /* fall through */
    }
  }
  return "https://grubshelf.app";
}

const siteUrl = getSiteUrl();

const description =
  "Track your pantry, expiry, and shopping list in one place. Less waste, fewer surprises — and the cilantro you forgot about, rescued before it goes blue.";

const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "grubshelf — the list on the fridge follows you",
    template: "%s · grubshelf",
  },
  description,
  applicationName: "grubshelf",
  keywords: [
    "pantry tracker",
    "food expiry tracker",
    "meal planner",
    "grocery list",
    "kitchen organizer",
    "reduce food waste",
    "shopping list app",
    "pantry management",
  ],
  authors: [{ name: "grubshelf" }],
  creator: "grubshelf",
  manifest: "/manifest.json",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "grubshelf — the list on the fridge follows you",
    description:
      "Track your pantry, expiry, and shopping list in one place. Less waste, fewer surprises.",
    url: siteUrl,
    siteName: "grubshelf",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "grubshelf — the list on the fridge follows you",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "grubshelf — the list on the fridge follows you",
    description:
      "Track your pantry, expiry, and shopping list in one place. Less waste, fewer surprises.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  other: {
    "theme-color": "#04342c",
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "grubshelf",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "iOS",
  description,
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "0",
    highPrice: "4.99",
    priceCurrency: "USD",
    offerCount: 2,
    offers: [
      {
        "@type": "Offer",
        name: "Free",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: "Premium",
        price: "4.99",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "4.99",
          priceCurrency: "USD",
          unitText: "MONTH",
        },
        availability: "https://schema.org/InStock",
      },
    ],
  },
  image: `${siteUrl}/og.png`,
  url: siteUrl,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "grubshelf",
  url: siteUrl,
  logo: `${siteUrl}/icon-512.png`,
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@grubshelf.com",
    contactType: "customer support",
  },
};

const faqJsonLd = marketingFaqsToJsonLd(siteUrl);

export const viewport = {
  themeColor: "#04342c",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plexMono.variable} ${patrickHand.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body>
        {children}
        {plausibleDomain ? (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
