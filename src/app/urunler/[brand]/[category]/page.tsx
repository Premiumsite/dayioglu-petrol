import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { getBrand } from "@/lib/content";
import { brandLabel, getCategory, productCategories } from "@/lib/products";

export function generateStaticParams() {
  return productCategories.map((c) => ({ brand: c.brand, category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string; category: string }>;
}): Promise<Metadata> {
  const { brand, category } = await params;
  const cat = getCategory(brand, category);
  if (!cat) return {};
  return {
    title: `${cat.title} | ${brandLabel(cat.brand)}`,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ brand: string; category: string }>;
}) {
  const { brand, category } = await params;
  const b = getBrand(brand);
  const cat = getCategory(brand, category);
  if (!b || !cat) notFound();

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">
            <Link href="/urunler" className="hover:text-[var(--text)]">
              Ürünler
            </Link>{" "}
            /{" "}
            <Link href={`/urunler/${brand}`} className="hover:text-[var(--text)]">
              {brandLabel(cat.brand)}
            </Link>{" "}
            / {cat.title}
          </p>
          <h1 className="display mt-4 text-5xl font-semibold">{cat.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">{cat.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/teklif" className="btn btn-primary">
              Bu grup için teklif al
            </Link>
            <a href={`mailto:info@dayioglupetrol.com.tr?subject=${encodeURIComponent(cat.title + " talebi")}`} className="btn btn-ghost">
              Mail gönder
            </a>
            <Link href="/kataloglar" className="btn btn-ghost">
              Katalog indir
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 space-y-4">
          {cat.products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 25}>
              <article
                id={p.slug}
                className="scroll-mt-28 rounded-[1.25rem] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <h2 className="display text-2xl font-semibold md:text-3xl">{p.name}</h2>
                    <p className="mt-3 leading-relaxed text-[var(--muted)]">{p.summary}</p>
                    {p.grades && (
                      <div className="mt-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                          Sınıflar / viskozite
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {p.grades.map((g) => (
                            <span
                              key={g}
                              className="rounded-full border border-[var(--line)] px-3 py-1 text-sm text-[var(--muted)]"
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {p.specs && (
                      <div className="mt-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                          Spesifikasyon
                        </p>
                        <p className="mt-2 text-sm text-[var(--muted)]">{p.specs.join(" · ")}</p>
                      </div>
                    )}
                    {p.applications && (
                      <div className="mt-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                          Uygulama
                        </p>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                          {p.applications.join(" · ")}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-col gap-2">
                    <Link
                      href={`/teklif?urun=${encodeURIComponent(p.name)}`}
                      className="btn btn-primary !min-h-10"
                    >
                      Teklif iste
                    </Link>
                    <a
                      href={`tel:02164887066`}
                      className="btn btn-ghost !min-h-10"
                    >
                      Ara
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
