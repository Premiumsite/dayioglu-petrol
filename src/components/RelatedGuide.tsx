import Link from "next/link";

const defaults = [
  { href: "/karsilastirma", label: "Karşılaştırma tablosu", desc: "Eşdeğer yağ satırları" },
  { href: "/arac-yag-sorgulama", label: "Araç yağ sorgulama", desc: "Maxima / Maximus yönü" },
  { href: "/teknik-foyler", label: "Teknik föyler", desc: "Katalog ve doküman" },
  { href: "/teklif", label: "Ücretsiz keşif", desc: "Teknik ekibe yazın" },
];

export function RelatedGuide({
  title = "İlgili sayfalar",
  items = defaults,
}: {
  title?: string;
  items?: { href: string; label: string; desc: string }[];
}) {
  return (
    <aside className="mt-14 rounded-[1.4rem] border border-[var(--line)] bg-[var(--cream)]/45 p-5 md:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">{title}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-xl border border-[var(--line)] bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:border-[var(--red)]/30"
          >
            <p className="text-sm font-semibold text-[var(--text)] group-hover:text-[var(--red-deep)]">
              {item.label}
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">{item.desc}</p>
          </Link>
        ))}
      </div>
    </aside>
  );
}
