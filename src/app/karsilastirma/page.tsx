import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { comparisonColumns, comparisonRows } from "@/lib/comparison";

export const metadata: Metadata = {
  title: "Karşılaştırma Tablosu",
  description:
    "Petrol Ofisi Maxima, Maximus, Maxigear ve Gravis hatlarını yan yana karşılaştırın. Doğru ürün seçimi için Dayıoğlu teknik destek.",
};

export default function ComparisonPage() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Karşılaştırma</p>
          <h1 className="display mt-4 max-w-3xl text-5xl font-semibold">
            Doğru hattı seçmek için net tablo.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--muted)]">
            Petrol Ofisi ana ürün ailelerini yan yana okuyun. Kararsız kaldığınızda arayın veya
            teklif formunu doldurun; sahaya göre öneri çıkarırız.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/urunler/petrol-ofisi" className="btn btn-ghost">
              Petrol Ofisi ürünleri
            </Link>
            <Link href="/teklif" className="btn btn-primary">
              Teknik destek al
            </Link>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 overflow-x-auto rounded-[1.4rem] border border-[var(--line)] bg-[var(--surface)]">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Özellik</th>
                  {comparisonColumns.map((col) => (
                    <th key={col.key}>
                      <span className="block text-[var(--text)] normal-case tracking-normal text-base font-semibold">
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
        </Reveal>

        <Reveal>
          <div className="mt-10 grid gap-4 rounded-[1.4rem] border border-[var(--line)] bg-[linear-gradient(120deg,#141c2b,#0b1018)] p-7 md:grid-cols-[1.2fr_0.8fr] md:items-center md:p-10">
            <div>
              <h2 className="display text-3xl font-semibold">Emin değil misiniz?</h2>
              <p className="mt-3 text-[var(--muted)]">
                Motor tipi, filo profili veya tesis ihtiyacını yazın. Uygun Petrol Ofisi / Texol /
                Petrofer / Tarmond hattını birlikte netleştiririz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a href="tel:02164887066" className="btn btn-ghost">
                0 (216) 488 70 66
              </a>
              <Link href="/teklif" className="btn btn-primary">
                Formu doldur
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
