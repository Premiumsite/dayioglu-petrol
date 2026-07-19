import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedGuide } from "@/components/RelatedGuide";
import { Reveal } from "@/components/Reveal";
import { VehicleOilFinder } from "@/components/VehicleOilFinder";

export const metadata: Metadata = {
  title: "Araç Yağ Sorgulama",
  description:
    "Binek, hafif ticari, ağır ticari ve motosiklet için Petrol Ofisi Maxima / Maximus / Maximoto önerisi. OEM onayı ve ücretsiz keşif ile doğrulayın.",
};

export default function VehicleOilPage() {
  return (
    <section className="section">
      <div className="container">
        <Breadcrumbs
          items={[
            { href: "/", label: "Ana Sayfa" },
            { label: "Araç yağ sorgulama" },
          ]}
        />
        <Reveal>
          <p className="eyebrow">Araç yağ sorgulama</p>
          <h1 className="display mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Aracınıza uygun hattı hızlı bulun.
          </h1>
          <p className="mt-5 max-w-2xl text-[0.98rem] text-[var(--muted)] md:text-lg">
            Araç tipini ve viskoziteyi seçin; Maxima, Maximus veya Maximoto yönlendirmesini alın.
            Nihai ürün seçimi OEM onayına göre teknik ekibimizle netleştirilir.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/karsilastirma" className="btn btn-ghost">
              Karşılaştırma tablosu
            </Link>
            <Link href="/teklif" className="btn btn-primary">
              Ücretsiz keşif
            </Link>
          </div>
        </Reveal>
        <VehicleOilFinder />
        <RelatedGuide
          items={[
            { href: "/karsilastirma", label: "Karşılaştırma", desc: "Eşdeğer satırlar" },
            {
              href: "/urunler/petrol-ofisi/motor-yaglari",
              label: "Motor yağları",
              desc: "Maxima / Maximus",
            },
            { href: "/teknik-foyler", label: "Teknik föyler", desc: "Kataloglar" },
            { href: "/teklif", label: "Teklif", desc: "Ücretsiz keşif" },
          ]}
        />
      </div>
    </section>
  );
}
