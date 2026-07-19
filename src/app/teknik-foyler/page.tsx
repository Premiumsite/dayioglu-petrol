import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedGuide } from "@/components/RelatedGuide";
import { Reveal } from "@/components/Reveal";
import { techSheets } from "@/lib/tech-sheets";

export const metadata: Metadata = {
  title: "Teknik Föyler ve Kataloglar",
  description:
    "Petrol Ofisi, Texol, Petrofer ve Tarmond teknik katalogları ve ürün föyleri. Hydro Oil, Maxima ve endüstriyel yağlayıcı dokümanları.",
};

export default function TechSheetsPage() {
  return (
    <section className="section">
      <div className="container">
        <Breadcrumbs
          items={[{ href: "/", label: "Ana Sayfa" }, { label: "Teknik föyler" }]}
        />
        <Reveal>
          <p className="eyebrow">Teknik föyler</p>
          <h1 className="display mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Kataloglar ve teknik dokümanlar.
          </h1>
          <p className="mt-5 max-w-2xl text-[var(--muted)]">
            Marka kataloglarını indirin; ürün grupları ve uygulama notları için ilgili sayfalara
            geçin.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3">
          {techSheets.map((sheet, i) => (
            <Reveal key={sheet.slug} delay={(i % 4) * 30}>
              <a
                href={sheet.href}
                {...(sheet.type === "PDF" || sheet.type === "PPTX" ? { download: true } : {})}
                className="group grid gap-3 rounded-2xl border border-[var(--line)] bg-white px-5 py-4 transition hover:border-[var(--red)]/30 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--gold)]">
                    {sheet.brand} · {sheet.category}
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-[var(--text)] group-hover:text-[var(--red-deep)]">
                    {sheet.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">{sheet.summary}</p>
                </div>
                <span className="inline-flex h-9 items-center justify-center rounded-full border border-[var(--line)] px-3 text-xs font-semibold text-[var(--muted)]">
                  {sheet.type}
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/kataloglar" className="btn btn-ghost">
            Kataloglar
          </Link>
          <Link href="/karsilastirma" className="btn btn-primary">
            Karşılaştırma
          </Link>
        </div>
        <RelatedGuide />
      </div>
    </section>
  );
}
