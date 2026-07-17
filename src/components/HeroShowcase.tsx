"use client";

import { useEffect, useState } from "react";

const slides = [
  { src: "/images/hero/product-group.png", alt: "Petrol Ofisi ürün grubu", label: "Petrol Ofisi portföyü" },
  { src: "/images/hero/maximus.png", alt: "Petrol Ofisi Maximus", label: "Petrol Ofisi · Ağır ticari" },
  { src: "/images/hero/maxigear.png", alt: "Petrol Ofisi Maxigear", label: "Şanzıman ve dişli" },
  { src: "/images/hero/texol-1.png", alt: "Texol endüstriyel yağlar", label: "Texol · Endüstriyel" },
  { src: "/images/hero/gearsyn.png", alt: "Texol Gearsyn", label: "Yüksek performans" },
];

const INTERVAL = 3000;

export function HeroShowcase() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
      <div className="soft-pulse absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,rgba(252,37,33,0.16),transparent_62%)] blur-2xl" />
      <div className="relative mx-auto aspect-[5/4] max-h-[240px] overflow-hidden rounded-[1.15rem] border border-white/70 bg-white/80 shadow-[0_18px_44px_rgba(51,51,51,0.12)] backdrop-blur-md sm:aspect-[4/3] sm:max-h-[320px]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.5),transparent_45%)]" />
        {slides.map((slide, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 m-auto max-h-[84%] max-w-[84%] object-contain drop-shadow-[0_18px_36px_rgba(51,51,51,0.18)] transition-all duration-500 ease-out ${
              i === index
                ? "translate-x-0 scale-100 opacity-100"
                : i === (index - 1 + slides.length) % slides.length
                  ? "-translate-x-6 scale-95 opacity-0"
                  : "translate-x-6 scale-95 opacity-0"
            }`}
          />
        ))}
      </div>
      <p className="relative z-[1] mt-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[var(--red-deep)] sm:text-sm">
        {slides[index].label}
      </p>
      <div className="relative z-[1] mt-3 flex justify-center gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Görsel ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`relative h-1.5 overflow-hidden rounded-full transition-all ${
              i === index ? "w-9 bg-[var(--line-strong)]" : "w-2.5 bg-[var(--line)] hover:bg-[var(--muted-2)]"
            }`}
          >
            {i === index && (
              <span key={index} className="hero-progress absolute inset-y-0 left-0 bg-[var(--red)]" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
