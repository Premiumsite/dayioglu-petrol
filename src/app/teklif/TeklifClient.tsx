"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/content";

export default function TeklifPage() {
  const searchParams = useSearchParams();
  const urunPrefill = searchParams.get("urun") ?? "";
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section">
      <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">Teklif formu</p>
          <h1 className="display mt-4 text-5xl font-semibold">Ürün teklifi alın.</h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
            İstediğiniz ürünü, firmayı ve iletişim bilgilerinizi yazın. Satış ekibimiz stok ve teknik
            uygunluk için dönüş yapar.
          </p>
          <div className="mt-8 space-y-3 text-sm text-[var(--muted)]">
            <p>
              Telefon:{" "}
              <a className="font-semibold text-[var(--text)]" href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`}>
                {company.phone}
              </a>
            </p>
            <p>
              Santral:{" "}
              <a className="font-semibold text-[var(--text)]" href={`tel:${company.phoneAlt.replace(/\s|\(|\)/g, "")}`}>
                {company.phoneAlt}
              </a>
            </p>
            <p>
              WhatsApp:{" "}
              <a
                className="font-semibold text-[var(--text)]"
                href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {company.whatsappDisplay}
              </a>
            </p>
            <Link href="/urunler" className="inline-block text-[var(--red)]">
              Ürün listesine git →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <form
            onSubmit={onSubmit}
            className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8"
          >
            {sent ? (
              <div className="py-12 text-center">
                <p className="display text-3xl font-semibold">Teklif talebiniz alındı.</p>
                <p className="mt-3 text-[var(--muted)]">
                  Demo ortamında kayıt simüle edilir. Canlıda e-posta / CRM bağlantısı kurulur.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="text-[var(--muted)]">Ad</span>
                    <input
                      required
                      name="ad"
                      className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
                    />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="text-[var(--muted)]">Soyad</span>
                    <input
                      required
                      name="soyad"
                      className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
                    />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="text-[var(--muted)]">E-posta</span>
                    <input
                      required
                      type="email"
                      name="email"
                      className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
                    />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="text-[var(--muted)]">Telefon</span>
                    <input
                      required
                      name="phone"
                      className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
                    />
                  </label>
                </div>
                <label className="grid gap-2 text-sm">
                  <span className="text-[var(--muted)]">Firma adı</span>
                  <input
                    name="firma"
                    className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="text-[var(--muted)]">Teklif istediğiniz ürün</span>
                  <input
                    required
                    name="urun"
                    defaultValue={urunPrefill}
                    placeholder="Örn. Maximus HD-E 5W-30, Coolsyn Ultra…"
                    className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="text-[var(--muted)]">Mesaj</span>
                  <textarea
                    required
                    name="mesaj"
                    rows={5}
                    className="resize-y rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--red)]"
                  />
                </label>
                <button type="submit" className="btn btn-primary mt-2 w-full sm:w-auto">
                  Teklif Gönder
                </button>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
