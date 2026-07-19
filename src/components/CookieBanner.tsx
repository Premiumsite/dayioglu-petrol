"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/components/LanguageProvider";

export function CookieBanner() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("dp-cookie-consent");
    if (!saved) {
      const timer = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  if (!visible) return null;

  const accept = () => {
    localStorage.setItem("dp-cookie-consent", "accepted");
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem("dp-cookie-consent", "essential");
    setVisible(false);
  };

  return (
    <div className="cookie-bar" role="dialog" aria-label={t("cookie.label")}>
      <p className="text-sm leading-relaxed text-[var(--muted)]">{t("cookie.text")}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={accept} className="btn btn-primary !min-h-10 !px-4 !text-sm">
          {t("cookie.accept")}
        </button>
        <button type="button" onClick={reject} className="btn btn-ghost !min-h-10 !px-4 !text-sm">
          {t("cookie.essential")}
        </button>
      </div>
    </div>
  );
}
