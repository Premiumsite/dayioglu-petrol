"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LOCALE_STORAGE_KEY } from "@/lib/i18n/config";
import { useI18n } from "@/components/LanguageProvider";

export default function EnglishRedirectPage() {
  const router = useRouter();
  const { setLocale } = useI18n();

  useEffect(() => {
    localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    setLocale("en");
    router.replace("/");
  }, [router, setLocale]);

  return (
    <section className="section">
      <div className="container max-w-xl py-16 text-center">
        <p className="text-4xl" aria-hidden>
          🇬🇧
        </p>
        <p className="mt-4 text-[var(--muted)]">Switching to English…</p>
      </div>
    </section>
  );
}
