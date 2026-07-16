"use client";

import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { SocialIcon } from "@/components/SocialIcon";
import { company } from "@/lib/content";
import { socials } from "@/lib/social";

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
      className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8"
    >
      {sent ? (
        <div className="py-10 text-center">
          <p className="display text-3xl font-semibold">Talebiniz alındı.</p>
          <p className="mt-3 text-[var(--muted)]">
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
      <div className="container grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <p className="eyebrow">İletişim</p>
          <h1 className="display mt-4 text-5xl font-semibold">Konuşalım.</h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
            Ürün seçimi, stok, katalog veya teknik destek için formu doldurun, arayın veya sosyal
            medyadan yazın.
          </p>

          <div className="mt-8 space-y-5 text-sm">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">Telefon</p>
              <a
                href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`}
                className="mt-1 block text-lg font-semibold hover:text-[var(--red)]"
              >
                {company.phone}
              </a>
              <a
                href={`tel:${company.phoneAlt.replace(/\s|\(|\)/g, "")}`}
                className="mt-1 block text-lg font-semibold hover:text-[var(--red)]"
              >
                {company.phoneAlt} <span className="text-sm font-normal text-[var(--muted)]">(PBX)</span>
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">WhatsApp</p>
              <a
                href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Merhaba, ")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-lg font-semibold hover:text-[var(--red)]"
              >
                {company.whatsappDisplay}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">E-posta</p>
              <a
                href={`mailto:${company.email}`}
                className="mt-1 block text-lg font-semibold hover:text-[var(--red)]"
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
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-sm font-semibold text-[var(--red)] hover:text-[var(--red-deep)]"
              >
                Haritada aç →
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] shadow-[var(--shadow-soft)]">
              <iframe
                title="Dayıoğlu konum haritası"
                src="https://www.google.com/maps?q=Esentepe+Mh.+E5+G%C3%BCney+Yan+Yol+Lapis+Han+Kartal+%C4%B0stanbul&output=embed"
                className="h-52 w-full border-0 grayscale-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--gold)]">Sosyal</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="social-chip grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] hover:border-[var(--red)]/50 hover:bg-[var(--red-soft)] hover:text-[var(--red)]"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <Suspense fallback={<div className="h-80 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)]" />}>
            <ContactForm />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}
