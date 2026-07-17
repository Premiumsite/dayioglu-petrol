"use client";

import Link from "next/link";
import { Counter } from "@/components/Counter";
import { HeroShowcase } from "@/components/HeroShowcase";
import { HomeTrustMedia } from "@/components/HomeTrustMedia";
import { Reveal } from "@/components/Reveal";
import { brands, company, sectors, services } from "@/lib/content";

const promises = [
  { title: "Güçlü stok", desc: "Kartal’da 1.500 m² depo" },
  { title: "Teknik dil", desc: "Doğru ürün, doğru uygulama" },
  { title: "Hızlı sevkiyat", desc: "İstanbul Anadolu odağında" },
  { title: "Yetkili hat", desc: "Petrol Ofisi + niche markalar" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden border-b border-[var(--line)]">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/slider1.jpg"
            alt=""
            className="hero-bg-img h-full w-full object-cover object-[center_35%] opacity-90"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(247,244,239,0.96)_0%,rgba(247,244,239,0.9)_48%,rgba(247,244,239,0.62)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_18%,rgba(252,37,33,0.12),transparent_45%)]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg)] to-transparent" />
        </div>

        <div className="container relative z-[1] grid items-center gap-8 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-14">
          <div className="hero-copy">
            <p className="eyebrow animate-fade-up">Dayıoğlu · 1990</p>
            <h1 className="display animate-fade-up mt-4 max-w-[14ch] text-[clamp(2.15rem,4.2vw,3.65rem)] font-semibold leading-[1.05] [animation-delay:80ms]">
              Endüstriye güç.
              <span className="mt-1 block text-[var(--muted)]">Sahaya disiplin.</span>
            </h1>
            <p className="animate-fade-up mt-5 max-w-lg text-[0.98rem] leading-relaxed text-[var(--muted)] [animation-delay:160ms] md:text-[1.05rem]">
              Petrol Ofisi’ni otuz üç yıldır taşıyoruz. Texol, Petrofer ve Tarmond ile spesifik
              hattı aynı çatıda topluyoruz — stoklayan, tavsiye eden, zamanında teslim eden taraf.
            </p>
            <div className="animate-fade-up mt-7 flex flex-wrap gap-3 [animation-delay:220ms]">
              <Link href="/kataloglar" className="btn btn-primary">
                Katalogları İncele
              </Link>
              <Link href="/teklif" className="btn btn-ghost">
                Teklif Al
              </Link>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:180ms]">
            <HeroShowcase />
          </div>
        </div>

        <div className="brand-marquee relative z-[2] border-t border-[var(--line)] bg-white/85 py-4 backdrop-blur-sm">
          <div
            className="marquee-track flex w-max gap-10 whitespace-nowrap pr-10 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text)] md:text-[0.95rem]"
            aria-hidden="true"
          >
            {[...brands, ...brands, ...brands, ...brands].map((b, i) => (
              <span key={`m-${b.slug}-${i}`} className="flex items-center gap-10">
                <span className={b.slug === "petrol-ofisi" ? "text-[var(--red)]" : ""}>{b.name}</span>
                <span className="text-[var(--red)]">●</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Güvence şeridi — sayılar + vaatler */}
      <section className="border-b border-[var(--line)] bg-white">
        <div className="container grid gap-0 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid grid-cols-3 gap-2 border-b border-[var(--line)] py-8 sm:gap-6 lg:border-b-0 lg:border-r lg:pr-10">
            <div>
              <p className="display text-[clamp(1.55rem,3vw,2.15rem)] font-semibold">
                <Counter to={33} suffix="+" duration={1600} delay={80} />
              </p>
              <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">yıl Petrol Ofisi</p>
            </div>
            <div>
              <p className="display text-[clamp(1.55rem,3vw,2.15rem)] font-semibold">
                <Counter to={2000} suffix="+" duration={2000} delay={80} />
              </p>
              <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">işletme ilişkisi</p>
            </div>
            <div>
              <p className="display text-[clamp(1.55rem,3vw,2.15rem)] font-semibold">
                <Counter to={1500} suffix=" m²" duration={1600} delay={80} />
              </p>
              <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">stok alanı</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 py-8 lg:pl-10">
            {promises.map((p) => (
              <div key={p.title}>
                <p className="text-sm font-semibold text-[var(--text)]">{p.title}</p>
                <p className="mt-0.5 text-xs text-[var(--muted)] sm:text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Portföy</p>
            <h2 className="display mt-4 max-w-3xl text-3xl font-semibold md:text-4xl">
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
                <div className="group grid grid-cols-[5.5rem_1fr] items-center overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--red)]/30 hover:shadow-[0_18px_48px_rgba(51,51,51,0.1)] sm:grid-cols-[7.5rem_1fr]">
                  <Link
                    href={`/markalar/${brand.slug}`}
                    className="grid h-full place-items-center bg-[linear-gradient(160deg,#faf7f2,#efebe4)] p-2 sm:p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={brand.heroImage}
                      alt={brand.name}
                      className="h-16 w-full object-contain transition duration-500 group-hover:scale-105 sm:h-22 sm:h-[5.5rem]"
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

      {/* Kırmızı dönüşüm bandı */}
      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#8f1417,#c11d1b_55%,#8f1417)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_-10%,rgba(255,255,255,0.16),transparent_55%)]" />
        <div className="container relative flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between md:py-11">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
              Doğru ürün, doğru uygulama
            </p>
            <p className="mt-2 max-w-xl text-xl font-semibold leading-snug text-white drop-shadow-sm md:text-2xl">
              Ürün karşılaştırması veya eşdeğer yağ seçimi mi gerekiyor?
            </p>
          </Reveal>
          <Reveal delay={80} className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/karsilastirma"
              className="inline-flex min-h-11 items-center rounded-full border border-white/60 px-5 text-sm font-semibold text-white transition hover:bg-white hover:text-[var(--red-deep)]"
            >
              Karşılaştırma Tablosu
            </Link>
            <Link
              href="/teklif"
              className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-[var(--red-deep)] shadow-sm transition hover:bg-[var(--cream)]"
            >
              Teknik Ekibe Sor
            </Link>
          </Reveal>
        </div>
      </section>

      {/* WHY */}
      <section className="section-tight border-b border-[var(--line)] bg-[var(--bg-elevated)]">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--line)] shadow-[var(--shadow-soft)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/facility-hq.jpg"
                alt="Dayıoğlu operasyon merkezi"
                className="media-pan aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/80 via-[var(--ink)]/20 to-transparent" />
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
            <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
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
                <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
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
                  <h3 className="text-lg font-semibold transition group-hover:text-[var(--red-deep)]">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-tight border-t border-[var(--line)]">
        <div className="container">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Hizmetler</p>
                <h2 className="display mt-3 max-w-2xl text-2xl font-semibold md:text-3xl">
                  Yağı satmak yetmez. Süreci yönetmek gerekir.
                </h2>
              </div>
              <Link href="/hizmetler" className="btn btn-ghost !min-h-10 !px-4 !text-sm">
                Tüm hizmetler
              </Link>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 40}>
                <Link
                  href={`/hizmetler#${service.slug}`}
                  className="group grid h-full grid-cols-[5.5rem_1fr] overflow-hidden rounded-xl border border-[var(--line)] bg-white transition hover:border-[var(--red)]/30 sm:grid-cols-[6.5rem_1fr]"
                >
                  <div className="relative h-full min-h-[5.5rem] overflow-hidden bg-[var(--surface-2)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-3 sm:p-3.5">
                    <h3 className="text-[0.95rem] font-semibold leading-snug text-[var(--text)] sm:text-base">
                      {service.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                      {service.summary}
                    </p>
                    <span className="mt-2 text-xs font-semibold text-[var(--red-deep)]">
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
                <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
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
