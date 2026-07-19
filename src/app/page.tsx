"use client";

import Link from "next/link";
import { Counter } from "@/components/Counter";
import { HeroShowcase } from "@/components/HeroShowcase";
import { HomeTrustMedia } from "@/components/HomeTrustMedia";
import { Reveal } from "@/components/Reveal";
import {
  brands,
  company,
  faqs,
  partnerLogos,
  sectors,
  services,
} from "@/lib/content";
import { TrustMarquee } from "@/components/TrustMarquee";
import { useI18n } from "@/components/LanguageProvider";

export default function HomePage() {
  const { t } = useI18n();

  const trustItems = [
    { kind: "counter" as const, to: 35, suffix: "+", label: t("home.years"), href: "/kurumsal" },
    { kind: "counter" as const, to: 2000, suffix: "+", label: t("home.firms"), href: "/#referanslar" },
    {
      kind: "text" as const,
      title: t("home.sameDay"),
      desc: t("home.sameDayDesc"),
      href: "/hizmetler#sevkiyat",
    },
    {
      kind: "text" as const,
      title: t("home.engineer"),
      desc: t("home.engineerDesc"),
      href: "/hizmetler#muhendislik",
    },
    {
      kind: "text" as const,
      title: t("home.analysis"),
      desc: t("home.analysisDesc"),
      href: "/hizmetler#laboratuvar",
    },
    {
      kind: "text" as const,
      title: t("home.discovery"),
      desc: t("home.discoveryDesc"),
      href: "/teklif",
    },
  ];

  const chips = [
    t("home.chip1"),
    t("home.chip2"),
    t("home.chip3"),
    t("home.chip4"),
    t("home.chip5"),
    t("home.chip6"),
  ];

  return (
    <>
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

        <div className="container relative z-[1] grid items-center gap-8 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:py-14">
          <div className="hero-copy">
            <p className="eyebrow animate-fade-up">{t("home.eyebrow")}</p>
            <h1 className="display animate-fade-up mt-4 max-w-[20ch] text-[clamp(2.1rem,3.8vw,3.25rem)] font-semibold leading-[1.1] [animation-delay:80ms]">
              {t("home.h1")}
            </h1>
            <p className="animate-fade-up mt-5 max-w-lg text-[0.98rem] leading-relaxed text-[var(--muted)] [animation-delay:160ms] md:text-[1.05rem]">
              {t("home.lead")}
            </p>
            <div className="animate-fade-up mt-7 flex flex-wrap gap-3 [animation-delay:220ms]">
              <Link href="/teklif" className="btn btn-primary">
                {t("cta.quote")}
              </Link>
              <Link href="/kataloglar" className="btn btn-ghost">
                {t("cta.catalogs")}
              </Link>
              <Link href="/urunler" className="btn btn-ghost">
                {t("cta.products")}
              </Link>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:180ms]">
            <HeroShowcase />
          </div>
        </div>

        <div className="relative z-[2] border-t border-[var(--line)] bg-white/95 backdrop-blur-sm">
          <div className="container grid grid-cols-2 gap-px bg-[var(--line)] md:grid-cols-4">
            {partnerLogos.map((logo) => (
              <Link
                key={logo.name}
                href={logo.href}
                className="group flex flex-col items-center justify-center gap-2 bg-white px-3 py-5 transition hover:bg-[var(--cream)] sm:px-5 sm:py-7"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-11 w-auto max-w-[150px] object-contain transition duration-300 group-hover:scale-105 sm:h-14 sm:max-w-[180px]"
                />
                <span className="text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)] sm:text-[11px]">
                  {logo.name}
                </span>
                <span className="hidden text-[10px] text-[var(--muted-2)] sm:block">{logo.note}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--line)] bg-white">
        <div className="container grid grid-cols-2 gap-px bg-[var(--line)] sm:grid-cols-3 lg:grid-cols-6">
          {trustItems.map((item) => (
            <Link
              key={item.kind === "counter" ? item.label : item.title}
              href={item.href}
              className="group flex flex-col justify-center bg-white px-4 py-6 transition hover:bg-[var(--cream)] sm:px-5 sm:py-7"
            >
              {item.kind === "counter" ? (
                <>
                  <p className="display text-[clamp(1.45rem,2.8vw,1.95rem)] font-semibold text-[var(--text)] transition group-hover:text-[var(--red-deep)]">
                    <Counter to={item.to} suffix={item.suffix} duration={2400} delay={100} />
                  </p>
                  <p className="mt-1 text-xs font-medium text-[var(--muted)] sm:text-sm">{item.label}</p>
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold leading-snug text-[var(--text)] transition group-hover:text-[var(--red-deep)] sm:text-[0.95rem]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[var(--muted)]">{item.desc}</p>
                </>
              )}
            </Link>
          ))}
        </div>
      </section>

      <TrustMarquee />

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{t("home.portfolioEyebrow")}</p>
            <h2 className="display mt-4 max-w-3xl text-3xl font-semibold md:text-4xl">
              {t("home.portfolioTitle")}
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">{t("home.portfolioLead")}</p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 md:grid-cols-2">
            {brands.map((brand, i) => (
              <Reveal key={brand.slug} delay={i * 50}>
                <div className="group grid grid-cols-[5.5rem_1fr] items-center overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--red)]/30 sm:grid-cols-[7.5rem_1fr]">
                  <Link
                    href={`/markalar/${brand.slug}`}
                    className="grid h-full place-items-center bg-[linear-gradient(160deg,#faf7f2,#efebe4)] p-2 sm:p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={brand.heroImage}
                      alt={brand.name}
                      className="h-16 w-full object-contain transition duration-500 group-hover:scale-105 sm:h-[5.5rem]"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-col justify-center p-3 sm:p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--red-deep)]">
                      {t(`brand.${brand.slug}.role`)}
                    </p>
                    <h3 className="display mt-1 text-lg font-semibold sm:text-xl">{brand.name}</h3>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{t(`brand.${brand.slug}.scope`)}</p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                      {t(`brand.${brand.slug}.summary`)}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold sm:text-sm">
                      <Link href={`/markalar/${brand.slug}`} className="text-[var(--red)]">
                        {t("cta.explore")}
                      </Link>
                      <Link
                        href={`/urunler/${brand.slug}`}
                        className="text-[var(--muted)] hover:text-[var(--text)]"
                      >
                        {t("cta.productsArrow")}
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#8f1417,#c11d1b_55%,#8f1417)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_-10%,rgba(255,255,255,0.16),transparent_55%)]" />
        <div className="container relative flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between md:py-11">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
              {t("home.bannerEyebrow")}
            </p>
            <p className="mt-2 max-w-xl text-xl font-semibold leading-snug text-white drop-shadow-sm md:text-2xl">
              {t("home.bannerTitle")}
            </p>
          </Reveal>
          <Reveal delay={80} className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/karsilastirma"
              className="inline-flex min-h-11 items-center rounded-full border border-white/60 px-5 text-sm font-semibold text-white transition hover:bg-white hover:text-[var(--red-deep)]"
            >
              {t("cta.comparison")}
            </Link>
            <Link
              href="/teklif"
              className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-[var(--red-deep)] shadow-sm transition hover:bg-[var(--cream)]"
            >
              {t("cta.freeDiscovery")}
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-tight border-b border-[var(--line)] bg-[var(--bg-elevated)]">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--line)] shadow-[var(--shadow-soft)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/facility-hq.jpg"
                alt="Dayıoğlu"
                className="media-pan aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/80 via-[var(--ink)]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                  {t("home.opsEyebrow")}
                </p>
                <p className="mt-1 text-lg font-semibold text-white">{t("home.opsTitle")}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <p className="eyebrow">{t("home.whyEyebrow")}</p>
            <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">{t("home.whyTitle")}</h2>
            <div className="mt-6 space-y-5 text-[var(--muted)]">
              <p>{t("home.whyP1")}</p>
              <p>{t("home.whyP2")}</p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {chips.map((item) => (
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

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">{t("home.sectorsEyebrow")}</p>
                <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
                  {t("home.sectorsTitle")}
                </h2>
              </div>
              <Link href="/sektorler" className="btn btn-ghost">
                {t("cta.allSectors")}
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.slice(0, 9).map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 50}>
                <Link
                  href={s.href}
                  className="group block h-full border-l-2 border-[var(--red)]/70 bg-[var(--surface)]/70 px-5 py-5 transition hover:bg-[var(--surface)]"
                >
                  <h3 className="text-lg font-semibold transition group-hover:text-[var(--red-deep)]">
                    {t(`sector.${i}.name`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {t(`sector.${i}.desc`)}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight border-t border-[var(--line)]">
        <div className="container">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">{t("home.servicesEyebrow")}</p>
                <h2 className="display mt-3 max-w-2xl text-2xl font-semibold md:text-3xl">
                  {t("home.servicesTitle")}
                </h2>
              </div>
              <Link href="/hizmetler" className="btn btn-ghost !min-h-10 !px-4 !text-sm">
                {t("cta.allServices")}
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
                      alt={t(`service.${service.slug}.title`)}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-3 sm:p-3.5">
                    <h3 className="text-[0.95rem] font-semibold leading-snug text-[var(--text)] sm:text-base">
                      {t(`service.${service.slug}.title`)}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                      {t(`service.${service.slug}.summary`)}
                    </p>
                    <span className="mt-2 text-xs font-semibold text-[var(--red-deep)]">
                      {t("cta.seeDetail")}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight border-y border-[var(--line)] bg-white">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{t("home.faqEyebrow")}</p>
            <h2 className="display mt-3 text-3xl font-semibold md:text-4xl">{t("home.faqTitle")}</h2>
          </Reveal>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 40}>
                <details className="group rounded-xl border border-[var(--line)] bg-[var(--cream)]/40 px-5 py-4 open:bg-white open:shadow-[var(--shadow-soft)]">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-[var(--text)] marker:content-none [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-3">
                      {t(`faq.${i}.q`)}
                      <span className="shrink-0 text-[var(--red)] transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t(`faq.${i}.a`)}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HomeTrustMedia />

      <section className="section">
        <div className="container overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[linear-gradient(120deg,#ffffff,#faf7f2_55%,#f3ebe8)] px-6 py-12 shadow-[var(--shadow-soft)] md:px-12">
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="eyebrow">{t("home.contactEyebrow")}</p>
                <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
                  {t("home.contactTitle")}
                </h2>
                <p className="mt-4 max-w-xl text-[var(--muted)]">{t("home.contactLead")}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/teklif" className="btn btn-primary">
                    {t("cta.quoteLong")}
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
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
