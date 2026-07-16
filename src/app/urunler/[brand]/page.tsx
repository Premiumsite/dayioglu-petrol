import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { brands, getBrand } from "@/lib/content";
import { brandLabel, getCategoriesByBrand } from "@/lib/products";

export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand } = await params;
  const b = getBrand(brand);
  if (!b) return {};
  return {
    title: `${b.name} Ürünleri`,
    description: b.summary,
  };
}

export default async function BrandProductsPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand } = await params;
  const b = getBrand(brand);
  if (!b) notFound();
  const cats = getCategoriesByBrand(b.slug);

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">
            <Link href="/urunler" className="hover:text-[var(--text)]">
              Ürünler
            </Link>{" "}
            / {brandLabel(b.slug)}
          </p>
          <h1 className="display mt-4 text-5xl font-semibold">{b.name} ürünleri</h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">{b.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {b.catalogs.map((c) => (
              <a key={c.href} href={c.href} download className="btn btn-ghost">
                {c.title}
              </a>
            ))}
            <Link href="/teklif" className="btn btn-primary">
              Bu markadan teklif al
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 space-y-8">
          {cats.map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 30}>
              <div className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                  <div>
                    <h2 className="display text-3xl font-semibold">{cat.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">{cat.description}</p>
                  </div>
                  <Link
                    href={`/urunler/${b.slug}/${cat.slug}`}
                    className="text-sm font-semibold text-[var(--red)]"
                  >
                    Kategoriyi aç →
                  </Link>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {cat.products.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/urunler/${b.slug}/${cat.slug}#${p.slug}`}
                      className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/40 p-4 transition hover:border-white/20"
                    >
                      <h3 className="font-semibold">{p.name}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">{p.summary}</p>
                      {p.grades && (
                        <p className="mt-3 text-xs text-[var(--gold)]">{p.grades.join(" · ")}</p>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
