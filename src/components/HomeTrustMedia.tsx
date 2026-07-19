"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { newsArticles } from "@/lib/news";
import { videos } from "@/lib/videos";
import { useI18n } from "@/components/LanguageProvider";

const references = [
  { name: "İstanbul Büyükşehir Belediyesi", image: "/images/references/ibb.jpg" },
  { name: "İSTAÇ", image: "/images/references/istac.png" },
  { name: "Ümraniye Belediyesi", image: "/images/references/umraniye.png" },
  { name: "15. Füze Üs Komutanlığı", image: "/images/references/fuze.jpg" },
  { name: "Johnson Controls", image: "/images/references/johnson.png" },
  { name: "thyssenkrupp", image: "/images/references/thyssen.jpg" },
  { name: "Kuzu Grup", image: "/images/references/kuzu.png" },
  { name: "İSFALT", image: "/images/references/isfalt.jpg" },
];

function PlayIcon() {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-full bg-white/95 text-[var(--red)] shadow-xl transition group-hover:scale-110">
      <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current" aria-hidden>
        <path d="M8 5.6v12.8L18.5 12 8 5.6Z" />
      </svg>
    </span>
  );
}

const homeNews = newsArticles.slice(0, 4);
const homeVideos = videos.slice(0, 3);

export function HomeTrustMedia() {
  const { t } = useI18n();

  return (
    <>
      <section id="referanslar" className="section-tight scroll-mt-24 border-y border-[var(--line)] bg-white">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">{t("media.refsEyebrow")}</p>
              <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
                {t("media.refsTitle")}
              </h2>
              <p className="mt-4 text-[var(--muted)]">{t("media.refsLead")}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--line)] bg-white sm:grid-cols-4">
            {references.map((reference, index) => (
              <Reveal key={reference.name} delay={(index % 4) * 35}>
                <div className="group grid h-28 place-items-center border-b border-r border-[var(--line)] p-4 sm:h-36 sm:p-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={reference.image}
                    alt={reference.name}
                    loading="lazy"
                    className="max-h-16 max-w-[90%] object-contain transition duration-300 group-hover:scale-105 sm:max-h-20"
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-[var(--muted-2)]">{t("media.refsNote")}</p>
        </div>
      </section>

      <section id="gundem" className="section scroll-mt-24 bg-[var(--cream)]">
        <div className="container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">{t("media.agendaEyebrow")}</p>
                <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
                  {t("media.agendaTitle")}
                </h2>
                <p className="mt-4 max-w-2xl text-[var(--muted)]">{t("media.agendaLead")}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/haberler" className="btn btn-ghost">
                  {t("media.allNews")}
                </Link>
                <Link href="/videolar" className="btn btn-ghost">
                  {t("media.videoArchive")}
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="grid gap-5 sm:grid-cols-2">
              {homeNews.map((item, index) => (
                <Reveal
                  key={item.slug}
                  delay={index * 50}
                  className={index === 0 ? "sm:col-span-2" : ""}
                >
                  <Link
                    href={`/haberler/${item.slug}`}
                    className={`group grid h-full overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:border-[var(--red)]/25 ${
                      index === 0 ? "sm:grid-cols-[0.95fr_1.05fr]" : ""
                    }`}
                  >
                    <div
                      className={`relative min-h-44 overflow-hidden ${
                        item.imageFit === "contain" ? "bg-[#111]" : "bg-[var(--surface-2)]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className={`absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105 ${
                          item.imageFit === "contain" ? "object-contain p-4" : "object-cover"
                        }`}
                      />
                    </div>
                    <div className="flex flex-col justify-center p-4 sm:p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                        {t("media.news")}
                      </p>
                      <h3 className="mt-1 text-base font-semibold leading-snug text-[var(--text)] group-hover:text-[var(--red-deep)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">{item.summary}</p>
                      <span className="mt-3 text-xs font-semibold text-[var(--red)]">
                        {t("media.readNews")}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="space-y-4">
              {homeVideos.map((video, index) => (
                <Reveal key={video.slug} delay={index * 45}>
                  <Link
                    href="/videolar"
                    className="group relative flex overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[var(--shadow-soft)]"
                  >
                    <div className="relative h-28 w-36 shrink-0 overflow-hidden bg-[var(--surface-2)] sm:h-32 sm:w-44">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={video.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 grid place-items-center bg-black/25">
                        <PlayIcon />
                      </div>
                    </div>
                    <div className="flex flex-col justify-center p-3 sm:p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                        {t("media.video")}
                      </p>
                      <h3 className="mt-1 text-sm font-semibold leading-snug text-[var(--text)]">
                        {video.title}
                      </h3>
                      <span className="mt-2 text-xs font-semibold text-[var(--red)]">
                        {t("media.watchArchive")}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
              <Reveal delay={120}>
                <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
                  <p className="text-sm font-semibold text-[var(--text)]">{t("media.tv")}</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{t("media.tvLead")}</p>
                  <Link href="/videolar" className="mt-3 inline-block text-sm font-semibold text-[var(--red)]">
                    {t("media.allVideos")}
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
