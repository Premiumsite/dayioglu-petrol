import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import { CookieBanner } from "@/components/CookieBanner";
import { FloatingCTA } from "@/components/FloatingCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TopBar } from "@/components/TopBar";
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
    default: "Dayıoğlu Petrol | Madeni Yağ ve Endüstriyel Yağ Çözümleri",
    template: "%s | Dayıoğlu Petrol",
  },
  description:
    "1990’dan beri Petrol Ofisi yetkili distribütörü. Texol, Petrofer ve Tarmond endüstriyel yağları; teknik destek, güçlü stok ve hızlı sevkiyat.",
  keywords: [
    "Dayıoğlu Petrol",
    "Petrol Ofisi madeni yağ",
    "endüstriyel yağ",
    "otomotiv yağları",
    "Texol Türkiye",
    "Petrofer",
    "Tarmond",
    "madeni yağ distribütörü İstanbul",
    "hidrolik yağ",
    "dişli yağı",
    "metal işleme yağı",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "Dayıoğlu Petrol",
    title: "Dayıoğlu Petrol | Endüstriye Güç, Sahaya Disiplin",
    description:
      "Petrol Ofisi, Texol, Petrofer ve Tarmond ürünleri; teknik destek, güçlü stok ve hızlı sevkiyat.",
    images: [
      {
        url: "/images/hero/texol-2.png",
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
    images: ["/images/hero/texol-2.png"],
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
  image: "https://dayioglupetrol.com.tr/images/hero/texol-2.png",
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
    "Petrol Ofisi yetkili distribütörü; otomotiv ve endüstriyel yağlarda stok, teknik destek ve sevkiyat hizmeti.",
  brand: ["Petrol Ofisi", "Texol", "Petrofer", "Tarmond"],
  sameAs: [
    "https://www.linkedin.com/in/dayioglu/",
    "https://www.instagram.com/dayioglupetrol/?hl=tr",
    "https://www.facebook.com/dayioglugroup/",
    "https://twitter.com/dayioglupetrol",
    "https://www.youtube.com/channel/UCIXHLFZJUkM___uxhtQJkqA/videos",
  ],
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
        <TopBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCTA />
        <CookieBanner />
      </body>
    </html>
  );
}
