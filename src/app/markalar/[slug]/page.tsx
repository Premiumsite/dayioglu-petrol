import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { brands, getBrand } from "@/lib/content";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const brand = getBrand(slug);
    if (!brand) return {};
    return {
      title: brand.name,
      description: brand.summary,
    };
  });
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const others = brands.filter((b) => b.slug !== brand.slug);

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-[var(--line)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(225,29,46,0.18),transparent_40%)]" />
        <div className="container relative grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">{brand.role}</p>
            <h1 className="display mt-4 text-5xl font-semibold md:text-6xl">{brand.name}</h1>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
              {brand.scope}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
              {brand.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {brand.catalogs.map((c) => (
                <a key={c.href} href={c.href} className="btn btn-primary" download>
                  {c.title} ({c.type})
                </a>
              ))}
              <Link href={`/urunler/${brand.slug}`} className="btn btn-ghost">
                Ürünleri gör
              </Link>
              <Link href="/teklif" className="btn btn-ghost">
                Teklif iste
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-8 rounded-full bg-[var(--red-soft)] blur-3xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={brand.heroImage}
              alt={brand.name}
              className="float-slow relative z-[1] mx-auto max-h-[380px] object-contain"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Ürün grupları</p>
            <h2 className="display mt-4 text-4xl font-semibold">Katalog kırılımları</h2>
            <p className="mt-3 max-w-2xl text-[var(--muted)]">
              Gruplar birbirine karışmadan listelenir. Detay spesifikasyon ve viskozite sınıfları
              için ilgili kataloğu indirin; saha seçimi için teknik ekibimizle görüşün.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {brand.categories.map((cat, i) => (
              <Reveal key={cat.title} delay={i * 50}>
                <div className="h-full rounded-[1.2rem] border border-[var(--line)] bg-[var(--surface)] p-6">
                  <h3 className="text-xl font-semibold">{cat.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[var(--muted)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--red)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight border-t border-[var(--line)] bg-[var(--bg-elevated)]">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Diğer hatlar</p>
            <h2 className="display mt-4 text-3xl font-semibold">Portföyün geri kalanı</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map((b) => (
              <Link
                key={b.slug}
                href={`/markalar/${b.slug}`}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[var(--red)]/30"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">{b.role}</p>
                <p className="mt-2 text-lg font-semibold">{b.name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{b.scope}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
