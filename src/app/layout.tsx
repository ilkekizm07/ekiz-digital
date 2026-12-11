import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { AGENCY_CONFIG, FAQS, PACKAGES } from "@/data/agency";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ekiz Digital — Antalya Web Tasarım & Yeni Nesil Dijital Deneyim Stüdyosu",
  description:
    "Antalya web tasarım stüdyosu Ekiz Digital: Aylık sunucu kirası 0 ₺, 24 saatte ücretsiz taslak, 3D etkileşimli modern web siteleri, komisyonsuz QR menü ve sipariş sistemleri.",
  keywords: [
    "Antalya web tasarım",
    "Ekiz Digital",
    "kurumsal web sitesi Antalya",
    "QR menü Antalya",
    "3D web tasarım",
    "komisyonsuz sipariş sitesi",
    "Muratpaşa web tasarım",
    "Lara web tasarım",
    "Konyaaltı web tasarım",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: AGENCY_CONFIG.brandName,
    title: "Ekiz Digital — Geleceğin Web Deneyimini Bugün Tasarlıyoruz",
    description:
      "Aylık sunucu kirası 0 ₺. 24 saatte işletmenize özel ücretsiz ön taslağınızı görün, beğenirseniz 2–5 günde canlıya alalım.",
    url: AGENCY_CONFIG.siteUrl,
    images: [{ url: `${AGENCY_CONFIG.siteUrl}assets/images/hero-monolith.webp` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ekiz Digital — Antalya Web Tasarım Stüdyosu",
    description: "24 saatte ücretsiz ön taslak, 0 ₺ aylık sunucu kirası, 95+ mobil hız.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "Ekiz Digital — Web Tasarım Stüdyosu",
      url: AGENCY_CONFIG.siteUrl,
      telephone: AGENCY_CONFIG.phoneHref,
      email: AGENCY_CONFIG.email,
      priceRange: "3900 ₺ - 14900 ₺",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Antalya",
        addressRegion: "Antalya",
        addressCountry: "TR",
      },
      areaServed: ["Antalya", "Muratpaşa", "Lara", "Konyaaltı", "Alanya", "Kemer", "Belek", "Türkiye"],
      sameAs: [AGENCY_CONFIG.instagramUrl],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Ekiz Digital Web Tasarım Paketleri",
        itemListElement: PACKAGES.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: String(p.price),
          priceCurrency: "TRY",
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.slice(0, 4).map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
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
      lang="tr"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="assets/images/ekiz-logo.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[#e8a849] selection:text-[#050608]">{children}</body>
    </html>
  );
}
