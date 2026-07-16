import Link from "next/link";
import { SocialIcon } from "@/components/SocialIcon";
import { brands, company } from "@/lib/content";
import { socials } from "@/lib/social";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-white">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.35fr_1fr_1fr_1fr] md:py-14">
        <div>
          <div className="mb-4 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logos/dayioglu-mark.svg" alt="" className="h-10 w-10" />
            <div>
              <p className="display text-xl font-semibold">Dayıoğlu</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                1990’dan beri
              </p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            Petrol Ofisi yetkili distribütörü. Texol, Petrofer ve Tarmond ile endüstriyel ve
            otomotiv yağ portföyünü tek çatı altında yönetiyoruz.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="social-chip grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] hover:border-[var(--red)]/50 hover:bg-[var(--red-soft)] hover:text-[var(--red)]"
              >
                <SocialIcon id={s.id} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
            Markalar & ürünler
          </p>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/urunler/${b.slug}`} className="hover:text-[var(--text)]">
                  {b.name} ürünleri
                </Link>
              </li>
            ))}
            <li>
              <Link href="/karsilastirma" className="hover:text-[var(--text)]">
                Karşılaştırma tablosu
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
            Kurumsal
          </p>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link href="/hizmetler" className="hover:text-[var(--text)]">
                Hizmetler
              </Link>
            </li>
            <li>
              <Link href="/sektorler" className="hover:text-[var(--text)]">
                Sektörler
              </Link>
            </li>
            <li>
              <Link href="/kataloglar" className="hover:text-[var(--text)]">
                Kataloglar
              </Link>
            </li>
            <li>
              <Link href="/kurumsal" className="hover:text-[var(--text)]">
                Hakkımızda
              </Link>
            </li>
            <li>
              <Link href="/#referanslar" className="hover:text-[var(--text)]">
                Bizi tercih edenler
              </Link>
            </li>
            <li>
              <Link href="/#gundem" className="hover:text-[var(--text)]">
                Haberler & videolar
              </Link>
            </li>
            <li>
              <Link href="/iletisim" className="hover:text-[var(--text)]">
                İletişim
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
            İletişim
          </p>
          <ul className="space-y-3 text-sm text-[var(--muted)]">
            <li>
              <a href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`} className="hover:text-[var(--text)]">
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`tel:${company.phoneAlt.replace(/\s|\(|\)/g, "")}`} className="hover:text-[var(--text)]">
                {company.phoneAlt}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text)]"
              >
                WhatsApp {company.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-[var(--text)]">
                {company.email}
              </a>
            </li>
            <li className="leading-relaxed">{company.address}</li>
            <li>
              <Link href="/teklif" className="font-semibold text-[var(--red)] hover:text-[var(--red-deep)]">
                Teklif formu →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-[linear-gradient(90deg,#e60000,#fc2521_55%,#7e1311)] text-white">
        <div className="container grid gap-5 py-5 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/12">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M12 21s6-5.1 6-11a6 6 0 1 0-12 0c0 5.9 6 11 6 11Z" />
                <circle cx="12" cy="10" r="2.2" />
              </svg>
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
                Kartal merkez
              </p>
              <p className="mt-1 max-w-xl text-sm font-medium leading-relaxed">{company.address}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`tel:${company.phoneAlt.replace(/\s|\(|\)/g, "")}`}
              className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-4 text-sm font-semibold transition hover:bg-white hover:text-[var(--red-deep)]"
            >
              {company.phoneAlt}
            </a>
            <a
              href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`}
              className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-4 text-sm font-semibold transition hover:bg-white hover:text-[var(--red-deep)]"
            >
              {company.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="bg-[#242e40] text-white">
        <div className="container grid gap-6 py-6 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {["Petrol Ofisi", "Texol", "Petrofer", "Tarmond"].map((brand) => (
              <span
                key={brand}
                className="rounded-lg border border-white/12 bg-white/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/85"
              >
                {brand}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/70">
              <Link href="/kurumsal" className="hover:text-white">Kurumsal</Link>
              <Link href="/hizmetler" className="hover:text-white">Hizmetler</Link>
              <Link href="/#gundem" className="hover:text-white">Haberler</Link>
              <Link href="/iletisim" className="hover:text-white">İletişim</Link>
            </div>
            <div className="flex flex-col gap-1 text-xs text-white/45 md:items-end">
              <p>© {new Date().getFullYear()} {company.legal}</p>
              <p>İstanbul Anadolu yakası · Petrol Ofisi yetkili distribütör</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
