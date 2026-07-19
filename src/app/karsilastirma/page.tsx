import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ComparisonExplorer } from "@/components/ComparisonExplorer";
import { RelatedGuide } from "@/components/RelatedGuide";
import { Reveal } from "@/components/Reveal";
import {
  comparisonColumns,
  comparisonRows,
  equivalentGuide,
} from "@/lib/comparison";
import {
  comparisonRowCount,
  comparisonTableCount,
  comparisonTables,
} from "@/lib/comparison-tables";

export const metadata: Metadata = {
  title: "Karşılaştırma Tablosu | Petrol Ofisi & Texol Muadil",
  description:
    "Petrol Ofisi ürünlerini Mobil, Shell, Castrol, Opet, Fuchs, Total ve Lukoil hatlarıyla karşılaştırın. Texol Chemical yüksek performans muadil tabloları.",
};

export default function ComparisonPage() {
  return (
    <section className="section">
      <div className="container">
        <Breadcrumbs
          items={[
            { href: "/", label: "Ana Sayfa" },
            { label: "Karşılaştırma" },
          ]}
        />
        <Reveal>
          <p className="eyebrow">Karşılaştırma</p>
          <h1 className="display mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Doğru hattı seçmek için net tablolar.
          </h1>
          <p className="mt-5 max-w-2xl text-[0.98rem] text-[var(--muted)] md:text-lg">
            {comparisonTableCount} kategori · {comparisonRowCount}+ ürün satırı. Petrol Ofisi
            eşdeğer karşılaştırmaları ve Texol Chemical yüksek performans muadilleri — ara, filtrele,
            teknik ekiple doğrula.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/arac-yag-sorgulama" className="btn btn-primary">
              Araç yağ sorgulama
            </Link>
            <Link href="/teknik-foyler" className="btn btn-ghost">
              Teknik föyler
            </Link>
            <Link href="/teklif" className="btn btn-ghost">
              Ücretsiz keşif
            </Link>
          </div>
        </Reveal>

        <ComparisonExplorer tables={comparisonTables} />

        <Reveal>
          <div className="mt-14">
            <h2 className="display text-2xl font-semibold md:text-3xl">
              Hızlı hat özeti (Maxima · Maximus · Maxigear · Gravis)
            </h2>
            <div className="mt-6 overflow-x-auto rounded-[1.4rem] border border-[var(--line)] bg-[var(--surface)]">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Özellik</th>
                    {comparisonColumns.map((col) => (
                      <th key={col.key}>
                        <span className="block text-base font-semibold normal-case tracking-normal text-[var(--text)]">
                          {col.title}
                        </span>
                        <span className="mt-1 block text-[11px] font-medium text-[var(--muted)]">
                          {col.subtitle}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <td className="text-sm text-[var(--muted)]">{row.maxima}</td>
                      <td className="text-sm text-[var(--muted)]">{row.maximus}</td>
                      <td className="text-sm text-[var(--muted)]">{row.maxigear}</td>
                      <td className="text-sm text-[var(--muted)]">{row.gravis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12">
            <h2 className="display text-2xl font-semibold md:text-3xl">Eşdeğer yağ özet rehberi</h2>
            <div className="mt-6 overflow-x-auto rounded-[1.4rem] border border-[var(--line)] bg-white">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-[var(--cream)]/60">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Petrol Ofisi / hat</th>
                    <th className="px-4 py-3 font-semibold">Uygulama</th>
                    <th className="px-4 py-3 font-semibold">Not</th>
                  </tr>
                </thead>
                <tbody>
                  {equivalentGuide.map((r) => (
                    <tr key={r.po} className="border-t border-[var(--line)]">
                      <td className="px-4 py-3 font-medium">{r.po}</td>
                      <td className="px-4 py-3 text-[var(--muted)]">{r.application}</td>
                      <td className="px-4 py-3 text-[var(--muted)]">{r.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <RelatedGuide />
      </div>
    </section>
  );
}
