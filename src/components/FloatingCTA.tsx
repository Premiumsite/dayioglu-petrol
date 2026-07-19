"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { company } from "@/lib/content";
import { useI18n } from "@/components/LanguageProvider";

export function FloatingCTA() {
  const { t, locale } = useI18n();
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const rtl = locale === "ar";

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const wa = `https://wa.me/${company.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(t("float.waText"))}`;

  return (
    <div
      ref={rootRef}
      className={`fixed bottom-5 z-[55] flex flex-col gap-2 transition duration-300 md:bottom-7 ${
        rtl ? "left-5 items-start md:left-7" : "right-5 items-end md:right-7"
      } ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <div
        className={`flex flex-col items-end gap-2 transition duration-300 ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#128C7E] px-4 text-sm font-semibold text-white shadow-lg transition hover:bg-[#25D366]"
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
            <path d="M12 3.2A8.3 8.3 0 0 0 4.2 16.7L3 21l4.4-1.15A8.3 8.3 0 1 0 12 3.2Zm0 15.1a6.8 6.8 0 0 1-3.46-.94l-.25-.15-2.6.68.7-2.53-.16-.26A6.8 6.8 0 1 1 12 18.3Zm3.72-4.86c-.2-.1-1.2-.6-1.39-.66-.19-.07-.32-.1-.46.1-.14.2-.53.66-.65.8-.12.13-.24.15-.44.05-.2-.1-.84-.31-1.6-.99-.59-.52-.99-1.17-1.1-1.37-.12-.2-.01-.3.09-.4.09-.09.2-.24.3-.36.1-.12.13-.2.2-.34.06-.13.03-.25-.02-.35-.05-.1-.46-1.1-.63-1.5-.17-.4-.34-.34-.46-.34h-.4c-.14 0-.35.05-.53.25-.18.2-.7.68-.7 1.66s.72 1.93.82 2.06c.1.13 1.4 2.14 3.4 3 .47.2.84.32 1.13.41.47.15.9.13 1.24.08.38-.06 1.2-.49 1.37-.96.17-.47.17-.88.12-.96-.05-.08-.18-.13-.38-.23Z" />
          </svg>
          WhatsApp
        </a>
        <a
          href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`}
          className="inline-flex min-h-10 items-center rounded-full bg-[var(--red)] px-4 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--red-deep)]"
          onClick={() => setOpen(false)}
        >
          {t("cta.call")} · {company.phone}
        </a>
        <Link
          href="/teklif"
          className="inline-flex min-h-10 items-center rounded-full border border-[var(--line-strong)] bg-white px-4 text-sm font-semibold text-[var(--text)] shadow-md transition hover:border-[var(--red)]/40"
          onClick={() => setOpen(false)}
        >
          {t("cta.quote")}
        </Link>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t("float.close") : t("float.open")}
        className={`grid h-12 w-12 place-items-center rounded-full border shadow-xl transition duration-300 ${
          open
            ? "border-[var(--red)] bg-[var(--red)] text-white"
            : "cta-attention border-[var(--line)] bg-white text-[var(--red)]"
        }`}
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path
              d="M7.5 4.5h3l1.2 3.2-1.8 1.2a11 11 0 0 0 5.2 5.2l1.2-1.8 3.2 1.2v3A2 2 0 0 1 17.5 18 13.5 13.5 0 0 1 4.5 5a2 2 0 0 1 3-0.5Z"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
