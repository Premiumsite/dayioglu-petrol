import Link from "next/link";
import { company } from "@/lib/content";
import { socials } from "@/lib/social";
import { SocialIcon } from "@/components/SocialIcon";

export function TopBar() {
  return (
    <div className="topbar relative z-[60] border-b border-[var(--line)] bg-white">
      <div className="container flex min-h-10 flex-wrap items-center justify-between gap-2 py-2 text-[12px] md:text-[13px]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[var(--muted)]">
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--red-deep)] lg:inline">
            {company.taglineTop}
          </span>
          <a
            href={`mailto:${company.email}`}
            className="group inline-flex items-center gap-2 transition hover:text-[var(--text)]"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full border border-[var(--line)] bg-[var(--cream)] transition group-hover:border-[var(--red)]/40 group-hover:text-[var(--red)]">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7">
                <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                <path d="m4.5 7.5 7.5 6 7.5-6" />
              </svg>
            </span>
            <span className="hidden sm:inline">{company.email}</span>
            <span className="sm:hidden">E-posta</span>
          </a>
          <a
            href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`}
            className="group inline-flex items-center gap-2 transition hover:text-[var(--text)]"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full border border-[var(--line)] bg-[var(--cream)] transition group-hover:border-[var(--red)]/40 group-hover:text-[var(--red)]">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M7.5 4.5h3l1.2 3.2-1.8 1.2a11 11 0 0 0 5.2 5.2l1.2-1.8 3.2 1.2v3A2 2 0 0 1 17.5 18 13.5 13.5 0 0 1 4.5 5a2 2 0 0 1 3-0.5Z" />
              </svg>
            </span>
            <span>{company.phone}</span>
          </a>
        </div>

        <div className="flex items-center gap-1.5">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="social-chip hidden h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:-translate-y-0.5 hover:border-[var(--red)]/50 hover:bg-[var(--red-soft)] hover:text-[var(--red)] sm:grid"
            >
              <SocialIcon id={s.id} />
            </a>
          ))}
          <Link
            href="/teklif"
            className="ml-2 hidden rounded-full border border-[var(--red)]/25 bg-[var(--red-soft)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red-deep)] transition hover:border-[var(--red)] hover:bg-[var(--red)] hover:text-white sm:inline-flex"
          >
            Teklif Al
          </Link>
        </div>
      </div>
    </div>
  );
}
