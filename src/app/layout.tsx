import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import { CookieBanner } from "@/components/CookieBanner";
import { FloatingCTA } from "@/components/FloatingCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TopBar } from "@/components/TopBar";
import { faqs } from "@/lib/content";
import "./globals.css";

/* Kurumsal kimlik: DIN Pro (body) → Barlow; Gilroy (display) → Fontshare */
const body = Barlow({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dayioglupetrol.com.tr"),
  title: {
    default:
      "Dayıoğlu Petrol | İstanbul Anadolu Yakası’nın En Güçlü Endüstriyel Yağ Distribütörü",
    template: "%s | Dayıoğlu Petrol",
  },
  description:
    "Petrol Ofisi yetkili distribütör. 35+ yıl, 2.000+ sanayi firması, aynı gün teslimat, teknik mühendis, yağ analizi, ücretsiz keşif. Texaco bölge deneyimi · Texol · Petrofer · Tarmond · Kartal stok.",
  keywords: [
    "Dayıoğlu Petrol",
    "Petrol Ofisi yetkili distribütör",
    "Petrol Ofisi madeni yağ",
    "endüstriyel yağ İstanbul Anadolu",
    "aynı gün yağ teslimat Kartal",
    "Texaco madeni yağ",
    "Texol Türkiye",
    "Petrofer",
    "Tarmond",
    "yağ analizi POLA",
    "eşdeğer yağ karşılaştırma",
    "hidrolik yağ",
    "metal işleme yağı",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "Dayıoğlu Petrol",
    title: "Dayıoğlu Petrol | Anadolu Yakası’nın En Güçlü Endüstriyel Yağ Distribütörü",
    description:
      "Petrol Ofisi yetkili · Texaco deneyimi · Texol · Petrofer. Stok, teknik mühendis, aynı gün teslimat, yağ analizi.",
    images: [
      {
        url: "/images/hero/texol-2.jpg",
        width: 1200,
        height: 630,
        alt: "Dayıoğlu Petrol endüstriyel yağ çözümleri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dayıoğlu Petrol | Madeni Yağ Çözümleri",
    description: "1990’dan beri otomotiv ve endüstriyel yağlarda güçlü stok ve teknik destek.",
    images: ["/images/hero/texol-2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      tr: "https://dayioglupetrol.com.tr/",
      en: "https://dayioglupetrol.com.tr/en",
    },
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "Dayıoğlu Petrol",
  legalName: "Dayıoğlu Petrol Ürünleri San. Dağ. Paz. Tic. Ltd. Şti.",
  url: "https://dayioglupetrol.com.tr",
  logo: "https://dayioglupetrol.com.tr/images/logos/dayioglu-logo-original.png",
  image: "https://dayioglupetrol.com.tr/images/hero/texol-2.jpg",
  foundingDate: "1990",
  telephone: "+90 216 488 70 66",
  email: "info@dayioglupetrol.com.tr",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Esentepe Mh. E5 Güney Yan Yol Lapis Han No: 25 D: 29",
    addressLocality: "Kartal",
    addressRegion: "İstanbul",
    postalCode: "34870",
    addressCountry: "TR",
  },
  areaServed: "İstanbul Anadolu Yakası",
  description:
    "İstanbul Anadolu Yakası’nın en güçlü endüstriyel yağ distribütörü. Petrol Ofisi yetkili; Texaco bölge deneyimi; stok, teknik mühendis, aynı gün teslimat. Texol, Petrofer, Tarmond.",
  brand: ["Petrol Ofisi", "Texaco", "Texol", "Petrofer", "Tarmond"],
  knowsAbout: [
    "endüstriyel yağ",
    "madeni yağ",
    "hidrolik yağ",
    "yağ analizi",
    "Petrol Ofisi",
    "Texaco",
    "Texol",
    "Petrofer",
  ],
  sameAs: [
    "https://www.linkedin.com/in/dayioglu/",
    "https://www.instagram.com/dayioglupetrol/?hl=tr",
    "https://www.facebook.com/dayioglugroup/",
    "https://twitter.com/dayioglupetrol",
    "https://www.youtube.com/channel/UCIXHLFZJUkM___uxhtQJkqA/videos",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Dayıoğlu Petrol",
  url: "https://dayioglupetrol.com.tr",
  inLanguage: ["tr-TR", "en", "es", "zh-CN", "ar"],
  publisher: { "@type": "Organization", name: "Dayıoğlu Petrol" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${body.variable} h-full`} style={{ ["--font-display" as string]: '"Gilroy", var(--font-body), system-ui, sans-serif' }}>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=gilroy@500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <AppProviders>
          <TopBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingCTA />
          <CookieBanner />
        </AppProviders>
      </body>
    </html>
  );
}
