"use client";

import { useEffect, useRef, useState } from "react";
import { locales, type Locale } from "@/lib/i18n/config";
import { useI18n } from "@/components/LanguageProvider";

/** SVG flags — emoji (🇹🇷) Windows’ta “TR” harfi gibi görünebiliyor */
function Flag({ code, className = "h-4 w-5" }: { code: Locale; className?: string }) {
  if (code === "tr") {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden>
        <rect width="30" height="20" fill="#E30A17" />
        <circle cx="11.5" cy="10" r="5.2" fill="#fff" />
        <circle cx="12.8" cy="10" r="4.1" fill="#E30A17" />
        <polygon
          fill="#fff"
          points="16.8,10 19.6,11.1 18.7,8.1 20.9,6.4 17.8,6.5 16.8,3.6 15.8,6.5 12.7,6.4 14.9,8.1 14,11.1"
        />
      </svg>
    );
  }
  if (code === "en") {
    return (
      <svg viewBox="0 0 60 30" className={className} aria-hidden>
        <rect width="60" height="30" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2.5" />
        <path d="M30,0 V30 M0,15 H60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="5" />
      </svg>
    );
  }
  if (code === "es") {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden>
        <rect width="30" height="20" fill="#AA151B" />
        <rect y="5" width="30" height="10" fill="#F1BF00" />
      </svg>
    );
  }
  if (code === "zh") {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden>
        <rect width="30" height="20" fill="#DE2910" />
        <polygon fill="#FFDE00" points="5.5,4 6.3,6.4 8.8,6.4 6.8,7.9 7.5,10.3 5.5,8.8 3.5,10.3 4.2,7.9 2.2,6.4 4.7,6.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden>
      <rect width="30" height="20" fill="#006C35" />
      <path d="M8,4 H22 V16 H8 Z" fill="#fff" />
      <path
        d="M11.5,10 a3.2,3.2 0 1 0 0.1,0 M14.2,7.5 L14.9,9.4 L16.9,9.4 L15.3,10.6 L15.9,12.5 L14.2,11.3 L12.5,12.5 L13.1,10.6 L11.5,9.4 L13.5,9.4 Z"
        fill="#006C35"
      />
    </svg>
  );
}

type Props = {
  compact?: boolean;
  className?: string;
};

export function LanguageSwitcher({ compact = false, className = "" }: Props) {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = locales.find((l) => l.code === locale) ?? locales[0];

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

  const pick = (code: Locale) => {
    setLocale(code);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t("common.chooseLanguage")}
        title={t("common.language")}
        className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white transition hover:border-[var(--red)]/40 ${
          compact ? "h-9 px-2" : "h-8 px-2"
        }`}
      >
        <Flag code={current.code} className="h-3.5 w-[1.35rem] rounded-[2px] shadow-sm" />
        <span className="sr-only">{current.name}</span>
        <svg
          viewBox="0 0 24 24"
          className={`h-3 w-3 text-[var(--muted)] transition ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t("common.chooseLanguage")}
          className="absolute end-0 top-[calc(100%+6px)] z-[70] min-w-[12rem] overflow-hidden rounded-2xl border border-[var(--line)] bg-white py-1 shadow-[0_16px_40px_rgba(51,51,51,0.14)]"
        >
          {locales.map((item) => {
            const active = item.code === locale;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => pick(item.code)}
                className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm transition hover:bg-[var(--cream)] ${
                  active ? "bg-[var(--red-soft)] font-semibold text-[var(--red-deep)]" : "text-[var(--text)]"
                }`}
              >
                <Flag code={item.code} className="h-4 w-6 shrink-0 rounded-[2px] shadow-sm" />
                <span className="flex-1">{item.name}</span>
                {active && (
                  <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--red)]">✓</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
