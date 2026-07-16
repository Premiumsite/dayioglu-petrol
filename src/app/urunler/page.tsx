import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { brands } from "@/lib/content";
import { allProducts, getCategoriesByBrand, brandLabel } from "@/lib/products";

export const metadata: Metadata = {
  title: "Ürünler",
  description:
    "Petrol Ofisi, Texol, Petrofer ve Tarmond ürün grupları. Motor yağından hidrolik ve metal işlemeye kadar detaylı ürün ağacı.",
};

export default function ProductsPage() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Ürün portföyü</p>
          <h1 className="display mt-4 max-w-4xl text-5xl font-semibold">
            Dört marka. Onlarca ürün grubu. Net seçim.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--muted)]">
            {allProducts.length}+ listelenmiş ürün ve seri. Markayı seçin, kategoriyi açın, doğru
            hattı bulun. Teknik seçim için teklif veya arama ile devam edin.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/karsilastirma" className="btn btn-ghost">
              Karşılaştırma Tablosu
            </Link>
            <Link href="/kataloglar" className="btn btn-ghost">
              Katalog İndir
            </Link>
            <Link href="/teklif" className="btn btn-primary">
              Ürün Danış
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 space-y-10">
          {brands.map((brand, i) => {
            const cats = getCategoriesByBrand(brand.slug);
            const count = cats.reduce((n, c) => n + c.products.length, 0);
            return (
              <Reveal key={brand.slug} delay={i * 40}>
                <article className="overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)]">
                  <div className="flex flex-col gap-4 border-b border-[var(--line)] p-6 md:flex-row md:items-center md:justify-between md:p-8">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                        {brand.role}
                      </p>
                      <h2 className="display mt-2 text-3xl font-semibold">{brand.name}</h2>
                      <p className="mt-2 text-sm text-[var(--muted)]">
                        {cats.length} kategori · {count} ürün / seri · {brand.scope}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/urunler/${brand.slug}`} className="btn btn-primary !min-h-10">
                        Tüm {brandLabel(brand.slug)} ürünleri
                      </Link>
                      <Link href={`/markalar/${brand.slug}`} className="btn btn-ghost !min-h-10">
                        Marka sayfası
                      </Link>
                    </div>
                  </div>
                  <div className="grid gap-0 md:grid-cols-2 lg:grid-cols-3">
                    {cats.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/urunler/${brand.slug}/${cat.slug}`}
                        className="border-t border-[var(--line)] p-5 transition hover:bg-[var(--red-soft)] md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
                      >
                        <h3 className="font-semibold">{cat.title}</h3>
                        <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">
                          {cat.description}
                        </p>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
                          {cat.products.length} seçenek →
                        </p>
                      </Link>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
