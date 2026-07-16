import type { Metadata } from "next";
import { Suspense } from "react";
import TeklifPage from "./TeklifClient";

export const metadata: Metadata = {
  title: "Teklif Al",
  description:
    "Dayıoğlu Petrol ürün teklif formu. Petrol Ofisi, Texol, Petrofer ve Tarmond için stok ve teknik teklif talebi.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="section container text-[var(--muted)]">Form yükleniyor…</div>}>
      <TeklifPage />
    </Suspense>
  );
}
