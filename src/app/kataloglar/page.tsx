import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { brands } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kataloglar",
  description: "Petrol Ofisi, Texol, Petrofer ve Tarmond ürün katalogları.",
};

export default function CatalogsPage() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Kataloglar</p>
          <h1 className="display mt-4 max-w-3xl text-5xl font-semibold">
            Marka marka, dosya dosya.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--muted)]">
            Ürün gruplarını sitede özetliyoruz; tam spesifikasyon ve sınıf listeleri için resmi
            katalogları indirin. Her markanın dosyası kendi satırında — karışmaz.
          </p>
        </Reveal>

        <div className="mt-12 space-y-5">
          {brands.map((brand, i) => (
            <Reveal key={brand.slug} delay={i * 60}>
              <div className="grid gap-6 rounded-[1.4rem] border border-[var(--line)] bg-[var(--surface)] p-6 md:grid-cols-[180px_1fr] md:p-8">
                <div className="grid place-items-center rounded-xl bg-[var(--surface-2)] p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.heroImage}
                    alt={brand.name}
                    className="max-h-28 object-contain"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                        {brand.role}
                      </p>
                      <h2 className="display mt-1 text-3xl font-semibold">{brand.name}</h2>
                      <p className="mt-1 text-sm text-[var(--muted)]">{brand.scope}</p>
                    </div>
                    <Link href={`/markalar/${brand.slug}`} className="text-sm font-semibold text-[var(--red)]">
                      Marka sayfası →
                    </Link>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {brand.catalogs.map((c) => (
                      <a key={c.href} href={c.href} download className="btn btn-ghost !min-h-11">
                        {c.title}
                        <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-xs text-[var(--muted)]">{c.type}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
