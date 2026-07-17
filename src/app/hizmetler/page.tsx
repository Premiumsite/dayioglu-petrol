import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Laboratuvar analizi, mühendislik, diagnostik, eğitim ve güvenli teslimat hizmetleri.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section border-b border-[var(--line)]">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Hizmetler</p>
            <h1 className="display mt-4 max-w-3xl text-3xl font-semibold md:text-4xl">
              Ürünün yanında saha desteği.
            </h1>
            <p className="mt-4 max-w-2xl text-[0.98rem] text-[var(--muted)] md:text-base">
              Analiz, mühendislik tavsiyesi, yerinde ölçüm, eğitim ve sevkiyat. Dayıoğlu’nda satış
              sonrası sessizlik yoktur; süreç birlikte yönetilir.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container space-y-8">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={40}>
              <article
                id={service.slug}
                className={`scroll-mt-28 grid overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative min-h-[200px] bg-[var(--surface-2)] md:min-h-[240px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-5 md:p-8">
                  <h2 className="display text-2xl font-semibold text-[var(--text)] md:text-[1.65rem]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] md:text-[0.98rem]">
                    {service.summary}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {service.points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-[var(--muted)]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="container mt-12 flex flex-wrap gap-3">
          <Link href="/teklif" className="btn btn-primary">
            Hizmet talebi oluştur
          </Link>
          <Link href="/iletisim" className="btn btn-ghost">
            İletişim
          </Link>
        </div>
      </section>
    </>
  );
}
