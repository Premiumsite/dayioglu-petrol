"use client";

import { useEffect, useState } from "react";

const slides = [
  { src: "/images/hero/maximus.png", alt: "Petrol Ofisi Maximus", label: "Petrol Ofisi · Ağır ticari" },
  { src: "/images/hero/product-group.png", alt: "Ürün grubu", label: "Petrol Ofisi portföyü" },
  { src: "/images/hero/maxigear.png", alt: "Petrol Ofisi Maxigear", label: "Şanzıman ve dişli" },
  { src: "/images/hero/texol-1.png", alt: "Texol endüstriyel yağlar", label: "Texol · Endüstriyel" },
  { src: "/images/hero/gearsyn.png", alt: "Texol Gearsyn", label: "Yüksek performans" },
];

const INTERVAL = 2800;

export function HeroShowcase() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_40%,rgba(252,37,33,0.16),transparent_60%)] blur-2xl" />
      <div className="relative mx-auto aspect-[5/4] max-h-[280px] overflow-hidden rounded-[1.25rem] border border-[var(--line)] bg-white/70 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:aspect-square sm:max-h-none sm:rounded-[1.5rem]">
        {slides.map((slide, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 m-auto max-h-[85%] max-w-[85%] object-contain drop-shadow-[0_20px_40px_rgba(51,51,51,0.18)] transition-all duration-500 ease-out sm:max-h-[88%] sm:max-w-[88%] ${
              i === index
                ? "translate-x-0 scale-100 opacity-100"
                : i === (index - 1 + slides.length) % slides.length
                  ? "-translate-x-8 scale-95 opacity-0"
                  : "translate-x-8 scale-95 opacity-0"
            }`}
          />
        ))}
      </div>
      <p className="relative z-[1] mt-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-[var(--red-deep)]">
        {slides[index].label}
      </p>
      <div className="relative z-[1] mt-4 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Görsel ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`relative h-2 overflow-hidden rounded-full transition-all ${
              i === index ? "w-12 bg-[var(--line-strong)]" : "w-3 bg-[var(--line)] hover:bg-[var(--muted-2)]"
            }`}
          >
            {i === index && (
              <span key={index} className="hero-progress absolute inset-y-0 left-0 bg-[var(--red)]" />
            )}
          </button>
        ))}
      </div>
      <p className="relative z-[1] mt-3 text-center text-xs text-[var(--muted-2)]">
        {index + 1} / {slides.length} · otomatik geçiş
      </p>
    </div>
  );
}
