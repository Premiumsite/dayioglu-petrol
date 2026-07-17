import { Reveal } from "@/components/Reveal";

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

const news = [
  {
    title: "Petrol Ofisi’nden Afet Bölgesi’ne 100 Milyon TL’lik Destek",
    summary:
      "Arama kurtarma ve enkaz kaldırma çalışmalarının kesintisiz sürmesi için enerji altyapısı seferber edildi.",
    image: "/images/news/afet.png",
    href: "https://dayioglupetrol.com.tr/article/haberler/petrol-ofisinden-afet-bolgesine-100-milyon-tllik-destek",
  },
  {
    title: "İstanbul–Trakya Bölgesi Kick Off Organizasyonu",
    summary:
      "Petrol Ofisi Madeni Yağlar ekibi ve bölge iş ortakları yeni dönem hedefleri için bir araya geldi.",
    image: "/images/news/kickoff.jpeg",
    href: "https://dayioglupetrol.com.tr/article/haberler/petrol-ofisi-madeni-yaglar-istanbul-trakya-bolgesi-kick-off-organizasyonu",
  },
  {
    title: "Bu Gurur Hepimizin",
    summary:
      "2019 pazar liderliğinde emeği geçen müşterilerimize, ekibimize ve iş ortaklarımıza teşekkürler.",
    image: "/images/news/liderlik.jpg",
    href: "https://dayioglupetrol.com.tr/article/haberler/bu-gurur-hepimizin",
  },
];

const videos = [
  {
    title: "Güçlü stok, hızlı satış ve sevkiyat",
    image: "/images/videos/stok.jpg",
    href: "https://www.youtube.com/watch?v=nHUhGonWZNw",
  },
  {
    title: "Petrol Ofisi Maxima Motor Yağları",
    image: "/images/videos/maxima.jpg",
    href: "https://www.youtube.com/watch?v=dz7cPpyYjiY",
  },
  {
    title: "Türkiye’nin Ofisi Petrol Ofisi",
    image: "/images/videos/turkiyenin-ofisi.jpg",
    href: "https://www.youtube.com/watch?v=2yi5OgQqjZI",
  },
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

export function HomeTrustMedia() {
  return (
    <>
      <section id="referanslar" className="section-tight scroll-mt-24 border-y border-[var(--line)] bg-white">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Referanslarımız</p>
              <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
                Bizi tercih edenler.
              </h2>
              <p className="mt-4 text-[var(--muted)]">
                Kamu, sanayi ve altyapı kuruluşlarında sürdürülebilir tedarik ve teknik çözüm
                ortaklığı.
              </p>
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
          <p className="mt-4 text-center text-xs text-[var(--muted-2)]">
            Logolar, Dayıoğlu’nun kamuya açık referans kayıtlarından alınmıştır.
          </p>
        </div>
      </section>

      <section id="gundem" className="section scroll-mt-24 bg-[var(--cream)]">
        <div className="container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Gündem</p>
                <h2 className="display mt-4 text-3xl font-semibold md:text-4xl">
                  Haberler ve videolar.
                </h2>
                <p className="mt-4 max-w-2xl text-[var(--muted)]">
                  Sektörden gelişmeler, iş ortaklıkları ve sahadaki Dayıoğlu deneyimi.
                </p>
              </div>
              <a
                href="https://dayioglupetrol.com.tr/page/videolar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Video arşivi
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="grid gap-5 sm:grid-cols-2">
              {news.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={index * 50}
                  className={index === 0 ? "sm:col-span-2" : ""}
                >
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group grid h-full overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:border-[var(--red)]/25 ${
                      index === 0 ? "sm:grid-cols-[0.95fr_1.05fr]" : ""
                    }`}
                  >
                    <div className="relative min-h-44 overflow-hidden bg-[var(--surface-2)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-5 sm:p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                        Haber
                      </p>
                      <h3 className="display mt-2 text-xl font-semibold leading-tight text-[var(--text)] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
                        {item.summary}
                      </p>
                      <span className="mt-5 text-sm font-semibold text-[var(--red)]">
                        Haberi oku →
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>

            <div className="space-y-4">
              {videos.map((video, index) => (
                <Reveal key={video.title} delay={index * 45}>
                  <a
                    href={video.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[7.5rem_1fr] overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[var(--shadow-soft)] transition hover:border-[var(--red)]/25 sm:grid-cols-[11rem_1fr]"
                  >
                    <div className="relative min-h-28 overflow-hidden bg-[var(--ink)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={video.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 grid place-items-center">
                        <PlayIcon />
                      </span>
                    </div>
                    <div className="flex flex-col justify-center p-4 sm:p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--red)]">
                        Video
                      </p>
                      <h3 className="mt-2 text-sm font-semibold leading-snug text-[var(--text)] sm:text-base">
                        {video.title}
                      </h3>
                      <span className="mt-3 text-xs font-semibold text-[var(--muted)]">
                        YouTube’da izle →
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
              <Reveal delay={140}>
                <div className="rounded-2xl border border-[var(--line)] bg-[linear-gradient(135deg,#333333,#1f1f1f)] p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                    Dayıoğlu TV
                  </p>
                  <p className="mt-3 text-lg font-semibold">
                    Ürün, uygulama ve saha videoları.
                  </p>
                  <a
                    href="https://www.youtube.com/channel/UCIXHLFZJUkM___uxhtQJkqA/videos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex text-sm font-semibold text-white"
                  >
                    Tüm videolar →
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
