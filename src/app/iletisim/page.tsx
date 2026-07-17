"use client";

import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { SocialLinks } from "@/components/SocialLinks";
import { company } from "@/lib/content";

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.199026803596!2d29.193096699999998!3d40.9113818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac55a6bcde5df%3A0x67b9b85404cd2b38!2zRGF5xLFvxJ9sdSBQZXRyb2wgw5xyw7xubGVyaSBTYW4uIERhxJ8uIFBhei4gdmUgVGljLiBMdGQuIMWedGk!5e0!3m2!1str!2str!4v1784267033743!5m2!1str!2str";

function ContactForm() {
  const params = useSearchParams();
  const urun = params.get("urun") || "";
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] md:p-7"
    >
      {sent ? (
        <div className="py-10 text-center">
          <p className="display text-2xl font-semibold md:text-3xl">Talebiniz alındı.</p>
          <p className="mt-3 text-sm text-[var(--muted)] md:text-base">
            Demo ortamında form gönderimi simüle edilir. Canlıya alınca e-posta veya CRM entegrasyonu
            bağlanır.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          <label className="grid gap-2 text-sm">
            <span className="text-[var(--muted)]">Ad Soyad</span>
            <input
              required
              name="name"
              className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="text-[var(--muted)]">Telefon</span>
              <input
                required
                name="phone"
                className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
              />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="text-[var(--muted)]">E-posta</span>
              <input
                required
                type="email"
                name="email"
                className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
              />
            </label>
          </div>
          <label className="grid gap-2 text-sm">
            <span className="text-[var(--muted)]">İlgilendiğiniz marka / konu</span>
            <select
              name="topic"
              className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
              defaultValue="petrol-ofisi"
            >
              <option value="petrol-ofisi">Petrol Ofisi</option>
              <option value="texol">Texol</option>
              <option value="petrofer">Petrofer</option>
              <option value="tarmond">Tarmond</option>
              <option value="karsilastirma">Ürün karşılaştırması</option>
              <option value="teknik">Teknik destek</option>
              <option value="diger">Diğer</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm">
            <span className="text-[var(--muted)]">Ürün / talep</span>
            <input
              name="product"
              defaultValue={urun}
              placeholder="Örn. Maximus HDE, Coolsyn Ultra…"
              className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
            />
          </label>
          <label className="grid gap-2 text-sm">
            <span className="text-[var(--muted)]">Mesaj</span>
            <textarea
              required
              name="message"
              rows={5}
              className="resize-y rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
            />
          </label>
          <button type="submit" className="btn btn-primary mt-2 w-full sm:w-auto">
            Gönder
          </button>
        </div>
      )}
    </form>
  );
}

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <Reveal>
            <p className="eyebrow">İletişim</p>
            <h1 className="display mt-3 text-3xl font-semibold md:text-4xl">Konuşalım.</h1>
            <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-[var(--muted)]">
              Ürün seçimi, stok, katalog veya teknik destek için formu doldurun, arayın veya sosyal
              medyadan yazın.
            </p>

            <div className="mt-7 space-y-5 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">Telefon</p>
                <a
                  href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`}
                  className="mt-1 block text-base font-semibold hover:text-[var(--red)] md:text-lg"
                >
                  {company.phone}
                </a>
                <a
                  href={`tel:${company.phoneAlt.replace(/\s|\(|\)/g, "")}`}
                  className="mt-1 block text-base font-semibold hover:text-[var(--red)] md:text-lg"
                >
                  {company.phoneAlt}{" "}
                  <span className="text-sm font-normal text-[var(--muted)]">(PBX)</span>
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">WhatsApp</p>
                <a
                  href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Merhaba, ")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-base font-semibold hover:text-[var(--red)] md:text-lg"
                >
                  {company.whatsappDisplay}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">E-posta</p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-1 block text-base font-semibold hover:text-[var(--red)] md:text-lg"
                >
                  {company.email}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">Adres</p>
                <p className="mt-1 max-w-sm leading-relaxed text-[var(--muted)]">{company.address}</p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--muted-2)]">
                  {company.warehouse}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Dayıoğlu Petrol " + company.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-[var(--red)] hover:text-[var(--red-deep)]"
                >
                  Google’da işletme profilini aç →
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">Sosyal</p>
              <SocialLinks size="md" className="mt-3 flex-wrap gap-2" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <Suspense
              fallback={<div className="h-80 rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)]" />}
            >
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>

        <Reveal delay={60}>
          <div className="mt-12 overflow-hidden rounded-[1.35rem] border border-[var(--line)] bg-white shadow-[var(--shadow-soft)]">
            <div className="flex flex-col gap-2 border-b border-[var(--line)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--red-deep)]">
                  İşletme konumu
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text)] md:text-base">
                  Dayıoğlu Petrol · Kartal / İstanbul
                </p>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Dayıoğlu Petrol " + company.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[var(--red)] hover:text-[var(--red-deep)]"
              >
                Yol tarifi al →
              </a>
            </div>
            <iframe
              title="Dayıoğlu Petrol Google işletme profili"
              src={MAP_EMBED}
              className="h-[280px] w-full border-0 sm:h-[380px] md:h-[450px]"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
