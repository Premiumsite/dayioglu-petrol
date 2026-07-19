import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedGuide } from "@/components/RelatedGuide";
import { Reveal } from "@/components/Reveal";
import { newsArticles } from "@/lib/news";

export const metadata: Metadata = {
  title: "Haberler",
  description:
    "Dayıoğlu Petrol ve Petrol Ofisi gündemi: pazar liderliği, Texaco, Maxima, saha etkinlikleri ve kurumsal haberler.",
};

export default function NewsIndexPage() {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: newsArticles.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://dayioglupetrol.com.tr/haberler/${a.slug}`,
      name: a.title,
    })),
  };

  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />
      <div className="container">
        <Breadcrumbs items={[{ href: "/", label: "Ana Sayfa" }, { label: "Haberler" }]} />
        <Reveal>
          <p className="eyebrow">Haberler</p>
          <h1 className="display mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Haberler ve gelişmeler.
          </h1>
          <p className="mt-5 max-w-2xl text-[var(--muted)]">
            Petrol Ofisi iş ortaklığı, saha etkinlikleri ve Dayıoğlu gündeminden seçilmiş haberler.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {newsArticles.map((item, i) => (
            <Reveal key={item.slug} delay={(i % 3) * 40}>
              <Link
                href={`/haberler/${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:border-[var(--red)]/25"
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden ${
                    item.imageFit === "contain" ? "bg-[#111]" : "bg-[var(--surface-2)]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                      item.imageFit === "contain" ? "object-contain p-4" : "object-cover"
                    }`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                    {item.date}
                  </p>
                  <h2 className="mt-2 text-base font-semibold leading-snug text-[var(--text)] group-hover:text-[var(--red-deep)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-[var(--muted)]">{item.summary}</p>
                  <span className="mt-auto pt-3 text-xs font-semibold text-[var(--red)]">
                    Haberi oku →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <RelatedGuide
          title="Keşfetmeye devam"
          items={[
            { href: "/videolar", label: "Videolar", desc: "Dayıoğlu TV" },
            { href: "/kurumsal", label: "Kurumsal", desc: "Biz kimiz" },
            { href: "/hizmetler", label: "Hizmetler", desc: "Analiz · sevkiyat" },
            { href: "/teklif", label: "Teklif", desc: "Ücretsiz keşif" },
          ]}
        />
      </div>
    </section>
  );
}
