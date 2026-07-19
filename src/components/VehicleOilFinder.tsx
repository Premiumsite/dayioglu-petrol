"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { vehicleCategories, vehicleOilOptions } from "@/lib/vehicle-oil";

export function VehicleOilFinder() {
  const [category, setCategory] = useState<(typeof vehicleCategories)[number]["id"]>("binek");
  const [viscosity, setViscosity] = useState<string>("all");

  const viscosities = useMemo(() => {
    const set = new Set(
      vehicleOilOptions.filter((o) => o.category === category).map((o) => o.viscosity),
    );
    return ["all", ...Array.from(set)];
  }, [category]);

  const results = useMemo(
    () =>
      vehicleOilOptions.filter(
        (o) => o.category === category && (viscosity === "all" || o.viscosity === viscosity),
      ),
    [category, viscosity],
  );

  return (
    <div className="mt-10 space-y-6">
      <div className="grid gap-4 rounded-[1.4rem] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow-soft)] md:grid-cols-2 md:p-7">
        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
            Araç tipi
          </span>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as typeof category);
              setViscosity("all");
            }}
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--cream)]/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--red)]/20"
          >
            {vehicleCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
            Viskozite / sınıf
          </span>
          <select
            value={viscosity}
            onChange={(e) => setViscosity(e.target.value)}
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--cream)]/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--red)]/20"
          >
            {viscosities.map((v) => (
              <option key={v} value={v}>
                {v === "all" ? "Tümü" : v}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="space-y-3">
        {results.map((r) => (
          <div
            key={r.id}
            className="grid gap-4 rounded-2xl border border-[var(--line)] bg-white p-5 md:grid-cols-[1fr_auto] md:items-center"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--red-deep)]">
                {r.viscosity}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[var(--text)]">{r.label}</h3>
              <p className="mt-2 text-sm font-medium text-[var(--text)]">{r.product}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{r.note}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={r.href} className="btn btn-ghost !min-h-10 !px-4 !text-sm">
                Ürünler
              </Link>
              <Link href="/teklif" className="btn btn-primary !min-h-10 !px-4 !text-sm">
                Keşif / teklif
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--cream)]/50 p-5 text-sm text-[var(--muted)]">
        <p className="font-semibold text-[var(--text)]">OEM onayı şarttır</p>
        <p className="mt-2 leading-relaxed">
          Bu araç kategori ve viskoziteye göre yönlendirir; nihai seçimi teknik ekip OEM / ACEA /
          API ile doğrular. Şanzıman, diferansiyel veya hidrolik için{" "}
          <Link href="/karsilastirma" className="font-semibold text-[var(--red)]">
            karşılaştırma tablosu
          </Link>
          na bakın.
        </p>
      </div>
    </div>
  );
}
