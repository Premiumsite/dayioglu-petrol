"use client";

const ticks = [
  "35+ yıl deneyim",
  "2.000+ sanayi firması",
  "Aynı gün teslimat · Anadolu",
  "Teknik mühendis desteği",
  "Yağ analizi · POLA",
  "Ücretsiz keşif",
  "Petrol Ofisi yetkili",
  "Texol · Petrofer · Tarmond",
];

export function TrustMarquee() {
  const loop = [...ticks, ...ticks];
  return (
    <div className="trust-marquee border-b border-[var(--line)] bg-[var(--ink)] text-white" aria-hidden>
      <div className="trust-marquee__viewport">
        <div className="trust-marquee__track">
          {loop.map((t, i) => (
            <span key={`${t}-${i}`} className="trust-marquee__item">
              {t}
              <span className="trust-marquee__dot" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
