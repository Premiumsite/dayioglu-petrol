"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import type { ComparisonTable } from "@/lib/comparison-tables";

export function ComparisonExplorer({ tables }: { tables: ComparisonTable[] }) {
  const [brand, setBrand] = useState<"all" | "petrol-ofisi" | "texol">("all");
  const [tableId, setTableId] = useState(tables[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filteredTables = useMemo(
    () => (brand === "all" ? tables : tables.filter((t) => t.brand === brand)),
    [brand, tables],
  );

  const active = useMemo(() => {
    const found = filteredTables.find((t) => t.id === tableId);
    return found ?? filteredTables[0] ?? null;
  }, [filteredTables, tableId]);

  const rows = useMemo(() => {
    if (!active) return [];
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return active.rows;
    return active.rows.filter((row) =>
      Object.values(row).some((v) => String(v).toLowerCase().includes(q)),
    );
  }, [active, deferredQuery]);

  if (!active) return null;

  return (
    <div className="mt-10 space-y-5">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: "Tümü" },
            { id: "petrol-ofisi", label: "Petrol Ofisi" },
            { id: "texol", label: "Texol muadil" },
          ] as const
        ).map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => {
              setBrand(b.id);
              const next = b.id === "all" ? tables[0] : tables.find((t) => t.brand === b.id);
              if (next) setTableId(next.id);
            }}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              brand === b.id
                ? "border-[var(--red)] bg-[var(--red)] text-white"
                : "border-[var(--line)] bg-white text-[var(--muted)] hover:border-[var(--red)]/40"
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="sr-only">Ürün ara</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ürün, marka veya muadil ara… (ör. maxima 5W-30, Klüber, Hydro Oil)"
            className="w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none ring-[var(--red)]/20 focus:ring-2"
          />
        </label>
        <Link href="/arac-yag-sorgulama" className="btn btn-ghost !min-h-11 justify-center">
          Araç yağ sorgulama
        </Link>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filteredTables.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTableId(t.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              active.id === t.id
                ? "border-[var(--red-deep)] bg-[var(--cream)] text-[var(--red-deep)]"
                : "border-[var(--line)] bg-white text-[var(--muted)] hover:border-[var(--red)]/30"
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-[1.4rem] border border-[var(--line)] bg-white shadow-[var(--shadow-soft)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--cream)]/50 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-[var(--text)]">{active.title}</p>
            <p className="text-xs text-[var(--muted)]">
              {rows.length} satır
              {deferredQuery ? ` · “${deferredQuery}”` : ""}
            </p>
          </div>
          <Link href="/teklif" className="text-xs font-semibold text-[var(--red)]">
            Emin değilseniz ücretsiz keşif →
          </Link>
        </div>
        <div className="max-h-[70vh] overflow-auto">
          <table className="min-w-full border-collapse text-left text-[12px] md:text-[13px]">
            <thead className="sticky top-0 z-[1] bg-[var(--surface-2)]">
              <tr>
                {active.columns.map((col) => (
                  <th
                    key={col}
                    className="whitespace-nowrap border-b border-[var(--line)] px-3 py-2.5 font-semibold text-[var(--text)] first:sticky first:left-0 first:bg-[var(--surface-2)]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={`${active.id}-${i}`} className="odd:bg-white even:bg-[var(--cream)]/25">
                  {active.columns.map((col, cIdx) => (
                    <td
                      key={col}
                      className={`max-w-[220px] border-b border-[var(--line)]/70 px-3 py-2 align-top text-[var(--muted)] ${
                        cIdx === 0
                          ? "sticky left-0 bg-inherit font-semibold text-[var(--text)]"
                          : ""
                      }`}
                    >
                      {row[col] || "—"}
                    </td>
                  ))}
                </tr>
              ))}
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={active.columns.length} className="px-4 py-10 text-center text-sm text-[var(--muted)]">
                    Sonuç yok. Farklı bir arama deneyin veya teknik ekibe yazın.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-[var(--muted-2)]">
        Tablolar bilgilendirme amaçlıdır; OEM onayı, ACEA/API sınıfı ve saha şartı nihai seçimi
        belirler. Dayıoğlu Petrol teknik ekibi ücretsiz keşif ile doğrular.
      </p>
    </div>
  );
}
