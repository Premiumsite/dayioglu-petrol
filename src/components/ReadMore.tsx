"use client";

import { useState } from "react";

export function ReadMore({
  preview,
  full,
  moreLabel = "Devamını oku",
  lessLabel = "Daha az göster",
}: {
  preview: React.ReactNode;
  full: React.ReactNode;
  moreLabel?: string;
  lessLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="space-y-4 text-[var(--muted)] leading-relaxed">{preview}</div>
      {open && <div className="mt-4 space-y-4 text-[var(--muted)] leading-relaxed">{full}</div>}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-5 text-sm font-semibold text-[var(--red)] hover:text-[var(--red-deep)]"
      >
        {open ? lessLabel : moreLabel} →
      </button>
    </div>
  );
}
