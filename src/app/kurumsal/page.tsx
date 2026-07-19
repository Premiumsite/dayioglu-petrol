import type { Metadata } from "next";
import Link from "next/link";
import { ReadMore } from "@/components/ReadMore";
import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kurumsal",
  description:
    "Dayıoğlu Petrol — 1990’dan beri Petrol Ofisi yetkili distribütörü. Texaco bölge deneyimi; Texol, Petrofer, Tarmond. İstanbul Anadolu yakasında stok, teknik destek ve aynı gün teslimat.",
};

const sectorList =
  "Metal işleme, inşaat, nakliye, lojistik, rent a car, savunma sanayii, kamu, ağaç işleme, boya–apre, çelik, çimento, gıda, fırıncılık, ilaç, madencilik makineleri, tekstil ve dokuma, otomotiv, rüzgâr enerjisi, raylı sistemler; rulman, doğrusal yatak, dişli, zincir, vida, kompresör ve pnömatik sistemler.";

export default function AboutPage() {
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-[var(--line)]">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero/about.jpg" alt="" className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,244,239,0.96),rgba(247,244,239,0.75))]" />
        </div>
        <div className="container relative py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">Kurumsal</p>
            <h1 className="display mt-4 max-w-[14ch] text-4xl font-semibold sm:text-5xl md:text-6xl">
              Biz kimiz.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Bölgede bilinen isim. Sahada hesap veren ekip. 1990’dan beri İstanbul Anadolu
              yakasında madeni yağ dağıtımı.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <h2 className="display text-3xl font-semibold md:text-4xl">Dayıoğlu Petrol</h2>
            <div className="mt-6">
              <ReadMore
                preview={
                  <>
                    <p>
                      {company.legal}, 1990 yılından bu yana kalite ve müşteri memnuniyetini hedefleyerek
                      endüstriyel ve otomotiv yağlarında İstanbul Anadolu yakasında{" "}
                      <strong className="font-semibold text-[var(--text)]">
                        Petrol Ofisi yetkili distribütörü
                      </strong>{" "}
                      olarak hizmet verir. {company.depot} depo kapasitesi ve konusunda uzman satış
                      ekibiyle iş ortaklarına stok, tavsiye ve zamanında sevkiyat sunar.
                    </p>
                    <p>
                      Gelişen sanayiye cevap vermek adına TEXACO / CHEVRON bölge deneyimini, TEXOL,
                      PETROFER ve TARMOND hatlarını da aynı çatı altında yönetiriz. Otuz yılı aşkın
                      deneyim, yüksek tedarik gücü ve saha bilgisiyle bölge sanayisine hizmet
                      etmekten gurur duyarız.
                    </p>
                  </>
                }
                full={
                  <>
                    <p>
                      Sizi dinler, sorunlarınıza uygulanabilir çözüm yolları geliştiririz. Otomotiv ve
                      endüstriyel yağ pazarında Petrol Ofisi markasıyla bölgesel{" "}
                      <strong className="font-semibold text-[var(--text)]">%27 pazar payı</strong>{" "}
                      liderliğimizle çalışıyoruz; pazar payımız ve ürün yelpazemiz her geçen gün
                      genişliyor.
                    </p>
                    <p>
                      Uluslararası marka portföyümüzle 2.000’den fazla işletmeye otomotivden sanayiye,
                      denizcilikten inşaata kadar ürün ve sektörel destek sunarak değer yaratmaya
                      devam ediyoruz.
                    </p>
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                        Hizmet verdiğimiz sektörler
                      </p>
                      <p className="text-sm">{sectorList}</p>
                    </div>
                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--cream)] p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--red-deep)]">
                        2019 Pazar Lideri
                      </p>
                      <p className="mt-2 text-sm">
                        Hem madeni yağ hem de madeni yağ ve kimyasallar toplam pazarında liderliğe
                        katkı sağlayan çalışma arkadaşlarımıza ve iş ortaklarımıza teşekkürlerimizle.
                      </p>
                    </div>
                  </>
                }
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {[
                { k: "1990", v: "Kuruluş" },
                { k: company.depot, v: "Depo kapasitesi" },
                { k: company.customers, v: "İşletme ilişkisi" },
                { k: "%27", v: "Bölgesel PO pazar payı*" },
              ].map((item) => (
                <div
                  key={item.v}
                  className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-[var(--shadow-soft)]"
                >
                  <p className="display text-2xl font-semibold">{item.k}</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.v}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[var(--muted-2)]">
              *Şirketin kendi beyanına dayanan bölgesel pazar payı bilgisi.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-tight border-t border-[var(--line)] bg-[var(--bg-elevated)]">
        <div className="container">
          <Reveal>
            <h2 className="display text-3xl font-semibold">Çalışma ilkeleri</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                {
                  t: "Stok disiplini",
                  d: "Talep gören ürünlerde minimum–maksimum stok seviyesi; rafta vaat, sahada karşılık.",
                },
                {
                  t: "Teknik netlik",
                  d: "Markalar ve ürün grupları birbirine girmez. Öneri, uygulamanın koşullarına göre yapılır.",
                },
                {
                  t: "Sevkiyat kalitesi",
                  d: "Liftli araçlar, forkliftli yükleme ve güvenli sürüş eğitimi almış ekiple hasarsız teslimat.",
                },
              ].map((x) => (
                <div key={x.t} className="border-t-2 border-[var(--red)] pt-5">
                  <h3 className="text-xl font-semibold">{x.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{x.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/teklif" className="btn btn-primary">
                Bizimle çalışın
              </Link>
              <Link href="/sektorler" className="btn btn-ghost">
                Sektörler
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
