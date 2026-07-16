"use client";

import Link from "next/link";
import { Counter } from "@/components/Counter";
import { HeroShowcase } from "@/components/HeroShowcase";
import { HomeTrustMedia } from "@/components/HomeTrustMedia";
import { Reveal } from "@/components/Reveal";
import { brands, company, sectors, services } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative min-h-[min(100svh,980px)] overflow-hidden border-b border-[var(--line)] bg-[var(--cream)]">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/texol-2.png"
            alt=""
            className="hero-bg-img h-full w-full object-cover object-center opacity-[0.18]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(247,244,239,0.97)_0%,rgba(247,244,239,0.9)_48%,rgba(255,255,255,0.72)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_28%,rgba(252,37,33,0.12),transparent_42%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
        </div>

        <div className="container relative z-[1] grid min-h-[min(100svh,980px)] items-center gap-8 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:py-10">
          <div className="hero-copy">
            <p className="eyebrow animate-fade-up">Dayıoğlu · 1990</p>
            <h1 className="display animate-fade-up mt-5 max-w-[13ch] text-[clamp(2.7rem,6.8vw,5.3rem)] font-semibold [animation-delay:80ms]">
              Endüstriye güç.
              <span className="mt-1 block text-[var(--muted)]">Sahaya disiplin.</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-[1.05rem] leading-relaxed text-[var(--muted)] [animation-delay:160ms] md:text-lg">
              Petrol Ofisi’ni otuz üç yıldır taşıyoruz. Texol, Petrofer ve Tarmond ile spesifik
              endüstriyel hattı aynı çatıda topluyoruz. Üretici değiliz; doğru ürünü stoklayan,
              tavsiye eden ve zamanında teslim eden tarafız.
            </p>
            <div className="animate-fade-up mt-8 flex flex-wrap gap-3 [animation-delay:220ms]">
              <Link href="/kataloglar" className="btn btn-primary">
                Katalogları İncele
              </Link>
              <Link href="/teklif" className="btn btn-ghost">
                Teklif Al
              </Link>
            </div>

            <div className="animate-fade-up mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-[var(--line)] pt-6 [animation-delay:300ms] sm:gap-6">
              <div>
                <p className="display text-[clamp(1.8rem,4vw,2.75rem)] font-semibold text-[var(--text)]">
                  <Counter to={33} suffix="+" duration={1600} delay={120} />
                </p>
                <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">yıl Petrol Ofisi</p>
              </div>
              <div>
                <p className="display text-[clamp(1.8rem,4vw,2.75rem)] font-semibold text-[var(--text)]">
                  <Counter to={2000} suffix="+" duration={2000} delay={120} />
                </p>
                <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">işletme ilişkisi</p>
              </div>
              <div>
                <p className="display text-[clamp(1.8rem,4vw,2.75rem)] font-semibold text-[var(--text)]">
                  <Counter to={4} duration={1200} delay={120} />
                </p>
                <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">marka hattı</p>
              </div>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:180ms]">
            <HeroShowcase />
          </div>
        </div>

        {/* Hero altı kayan markalar — sağdan sola */}
        <div className="brand-marquee relative z-[2] border-t border-[var(--line)] bg-white/80 py-5 backdrop-blur-sm">
          <div
            className="marquee-track flex w-max gap-12 whitespace-nowrap pr-12 text-base font-semibold uppercase tracking-[0.22em] text-[var(--text)] md:text-lg"
            aria-hidden="true"
          >
            {[...brands, ...brands].map((b, i) => (
              <span key={`a-${b.slug}-${i}`} className="flex items-center gap-12">
                <span className={b.slug === "petrol-ofisi" ? "text-[var(--red)]" : ""}>{b.name}</span>
                <span className="text-[var(--red)]">●</span>
              </span>
            ))}
            {[...brands, ...brands].map((b, i) => (
              <span key={`b-${b.slug}-${i}`} className="flex items-center gap-12">
                <span className={b.slug === "petrol-ofisi" ? "text-[var(--red)]" : ""}>{b.name}</span>
                <span className="text-[var(--red)]">●</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Portföy</p>
            <h2 className="display mt-4 max-w-3xl text-4xl font-semibold md:text-5xl">
              Dört marka. Net sınırlar. Karışmayan hatlar.
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              Ana iş Petrol Ofisi. Niche ve yüksek marjlı özel yağlar Texol’da. OEM onaylı Alman
              proses hattı Petrofer’de. Endüstriyel bakım mimarisi Tarmond’da.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 md:grid-cols-2">
            {brands.map((brand, i) => (
              <Reveal key={brand.slug} delay={i * 50}>
                <div className="group grid grid-cols-[5.5rem_1fr] items-center overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] transition hover:border-[var(--red)]/30 sm:grid-cols-[7rem_1fr]">
                  <Link
                    href={`/markalar/${brand.slug}`}
                    className="grid h-full place-items-center bg-[linear-gradient(160deg,#faf7f2,#efebe4)] p-2 sm:p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={brand.heroImage}
                      alt={brand.name}
                      className="h-16 w-full object-contain transition duration-500 group-hover:scale-105 sm:h-20"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-col justify-center p-3 sm:p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--red-deep)]">
                      {brand.role}
                    </p>
                    <h3 className="display mt-1 text-lg font-semibold sm:text-xl">{brand.name}</h3>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{brand.scope}</p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                      {brand.summary}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold sm:text-sm">
                      <Link href={`/markalar/${brand.slug}`} className="text-[var(--red)]">
                        İncele →
                      </Link>
                      <Link href={`/urunler/${brand.slug}`} className="text-[var(--muted)] hover:text-[var(--text)]">
                        Ürünler →
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[linear-gradient(90deg,rgba(252,37,33,0.08),rgba(255,255,255,0.95),rgba(126,19,17,0.06))]">
        <div className="container flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--red-deep)]">
              Doğru ürün, doğru uygulama
            </p>
            <p className="mt-2 text-xl font-semibold">
              Ürün karşılaştırması veya eşdeğer yağ seçimi mi gerekiyor?
            </p>
          </Reveal>
          <Reveal delay={80} className="flex shrink-0 flex-wrap gap-3">
            <Link href="/karsilastirma" className="btn btn-ghost">
              Karşılaştırma Tablosu
            </Link>
            <Link href="/urunler" className="btn btn-ghost">
              Tüm Ürünler
            </Link>
            <Link href="/teklif" className="btn btn-primary">
              Teknik Ekibe Sor
            </Link>
          </Reveal>
        </div>
      </section>

      {/* WHY */}
      <section className="section-tight border-y border-[var(--line)] bg-[var(--bg-elevated)]">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--line)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/facility-hq.jpg"
                alt="Dayıoğlu operasyon merkezi"
                className="media-pan aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/75 via-[var(--ink)]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                  Stok · Teknik · Sevkiyat
                </p>
                <p className="mt-1 text-lg font-semibold text-white">Kartal merkezli operasyon</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <p className="eyebrow">Neden Dayıoğlu</p>
            <h2 className="display mt-4 text-4xl font-semibold md:text-5xl">
              Stok gücü, teknik dil, sahada karşılık.
            </h2>
            <div className="mt-6 space-y-5 text-[var(--muted)]">
              <p>
                Müşteri siteye girdiğinde üretici broşürü değil; bölgede stok tutan, ürünü bilen ve
                sevkiyatı yöneten bir iş ortağı görmeli.
              </p>
              <p>
                {company.depot} depolama, uzman satış ekibi ve laboratuvar–mühendislik desteği ile
                otomotivden ağır sanayiye kadar aynı standartta hizmet veriyoruz.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Petrol Ofisi yetkili distribütör",
                "Texol bölgesel satış gücü",
                "Petrofer spesifik hat",
                "Tarmond endüstriyel bakım",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm transition hover:border-[var(--red)]/30"
                >
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTORS */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Sektörler</p>
                <h2 className="display mt-4 text-4xl font-semibold md:text-5xl">
                  Sektör sektör net ayrım.
                </h2>
              </div>
              <Link href="/sektorler" className="btn btn-ghost">
                Tüm sektörler
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.slice(0, 9).map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 50}>
                <div className="group h-full border-l-2 border-[var(--red)]/70 bg-[var(--surface)]/70 px-5 py-5 transition hover:bg-[var(--surface)]">
                  <h3 className="text-lg font-semibold transition group-hover:text-[var(--red-deep)]">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES — all with photos */}
      <section className="section-tight border-t border-[var(--line)]">
        <div className="container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Hizmetler</p>
                <h2 className="display mt-4 max-w-3xl text-4xl font-semibold md:text-5xl">
                  Yağı satmak yetmez. Süreci yönetmek gerekir.
                </h2>
              </div>
              <Link href="/hizmetler" className="btn btn-ghost">
                Tüm hizmetler
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 60}>
                <Link
                  href={`/hizmetler#${service.slug}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] transition hover:border-[var(--red)]/25 ${
                    i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[var(--surface-2)] sm:aspect-[16/10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
                    <h3 className="display text-lg font-semibold text-[var(--text)] sm:text-xl md:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--muted)] sm:line-clamp-3">
                      {service.summary}
                    </p>
                    <span className="mt-4 text-sm font-semibold text-[var(--red)]">
                      Detayı gör →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HomeTrustMedia />

      {/* CTA */}
      <section className="section">
        <div className="container overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[linear-gradient(120deg,#ffffff,#faf7f2_55%,#f3ebe8)] px-6 py-12 shadow-[var(--shadow-soft)] md:px-12">
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="eyebrow">İletişim</p>
                <h2 className="display mt-4 text-4xl font-semibold md:text-5xl">
                  Doğru yağ için doğru soruyu sorun.
                </h2>
                <p className="mt-4 max-w-xl text-[var(--muted)]">
                  Ürün seçimi, katalog, stok ve sevkiyat için ekibimizle hızlıca görüşün. Teknik
                  ihtiyacı netleştirir, uygun hattı öneririz.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/iletisim" className="btn btn-primary">
                    İletişime Geç
                  </Link>
                  <a href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`} className="btn btn-ghost">
                    {company.phone}
                  </a>
                </div>
              </div>
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero/maximus.png"
                  alt="Petrol Ofisi Maximus"
                  className="float-slow relative z-[1] mx-auto max-h-80 object-contain drop-shadow-2xl"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero/maxigear.png"
                  alt=""
                  className="absolute bottom-0 left-4 hidden max-h-36 opacity-80 md:block"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero/gravis.png"
                  alt=""
                  className="absolute bottom-2 right-2 hidden max-h-36 opacity-80 md:block"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
