"use client";

import { useEffect, useState } from "react";

export function CookieBanner() {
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
    <div className="cookie-bar" role="dialog" aria-label="Çerez bildirimi">
      <p className="text-sm leading-relaxed text-[var(--muted)]">
        Site deneyimini iyileştirmek için zorunlu çerezler ve tercihe bağlı analitik çerezler
        kullanıyoruz. Devam ederek çerez politikamızı kabul etmiş olursunuz.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={accept} className="btn btn-primary !min-h-10 !px-4 !text-sm">
          Kabul et
        </button>
        <button type="button" onClick={reject} className="btn btn-ghost !min-h-10 !px-4 !text-sm">
          Yalnızca gerekli
        </button>
      </div>
    </div>
  );
}
