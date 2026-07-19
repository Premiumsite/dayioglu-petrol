import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { videos } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Videolar",
  description:
    "Dayıoğlu Petrol ve Petrol Ofisi video arşivi: stok, Maxima, kurumsal tanıtım ve kampanyalar.",
};

export default function VideosPage() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Videolar</p>
          <h1 className="display mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Dayıoğlu TV arşivi.
          </h1>
          <p className="mt-5 max-w-2xl text-[var(--muted)]">
            Stok, Maxima, kurumsal tanıtım ve kampanya videolarını buradan izleyebilirsiniz.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8">
          {videos.map((video, i) => (
            <Reveal key={video.slug} delay={(i % 3) * 40}>
              <article className="grid overflow-hidden rounded-[1.4rem] border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] lg:grid-cols-[1.2fr_0.8fr]">
                <div className="relative aspect-video bg-black lg:aspect-auto lg:min-h-[280px]">
                  <iframe
                    title={video.title}
                    src={`https://www.youtube.com/embed/${video.youtubeId}`}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-col justify-center p-5 md:p-7">
                  <h2 className="display text-xl font-semibold md:text-2xl">{video.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{video.summary}</p>
                  <a
                    href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 text-sm font-semibold text-[var(--red)]"
                  >
                    YouTube’da aç →
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/haberler" className="btn btn-ghost">
            Haberler
          </Link>
        </div>
      </div>
    </section>
  );
}
