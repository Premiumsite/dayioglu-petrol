import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { getNews, newsArticles } from "@/lib/news";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newsArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getNews(slug);
  if (!article) return { title: "Haber" };
  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: [{ url: article.image, alt: article.imageAlt }],
      type: "article",
    },
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getNews(slug);
  if (!article) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    datePublished: article.date,
    description: article.summary,
    image: `https://dayioglupetrol.com.tr${article.image}`,
    author: { "@type": "Organization", name: "Dayıoğlu Petrol" },
    publisher: {
      "@type": "Organization",
      name: "Dayıoğlu Petrol",
      logo: "https://dayioglupetrol.com.tr/images/logos/dayioglu-logo-original.png",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="section">
        <div className="container max-w-3xl">
          <Reveal>
            <Link href="/haberler" className="text-sm font-semibold text-[var(--red)]">
              ← Tüm haberler
            </Link>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              {article.date} · {article.tags.join(" · ")}
            </p>
            <h1 className="display mt-3 text-3xl font-semibold md:text-4xl">{article.title}</h1>
            <p className="mt-4 text-lg text-[var(--muted)]">{article.summary}</p>
          </Reveal>
          <Reveal delay={60}>
            <div
              className={`relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--line)] ${
                article.imageFit === "contain" ? "bg-[#111]" : "bg-[var(--surface-2)]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.image}
                alt={article.imageAlt}
                className={`h-full w-full ${
                  article.imageFit === "contain" ? "object-contain p-6" : "object-cover"
                }`}
              />
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="prose-dayioglu mt-8 space-y-4 text-[0.98rem] leading-relaxed text-[var(--muted)]">
              {article.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/teklif" className="btn btn-primary">
                Teklif / keşif
              </Link>
              <Link href="/haberler" className="btn btn-ghost">
                Haberlere dön
              </Link>
            </div>
          </Reveal>
        </div>
      </article>
    </>
  );
}
