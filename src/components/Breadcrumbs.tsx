import Link from "next/link";

export type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href
        ? { item: `https://dayioglupetrol.com.tr${item.href === "/" ? "" : item.href}` }
        : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Sayfa yolu" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted)]">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={`${item.label}-${i}`} className="inline-flex items-center gap-1.5">
                {i > 0 ? <span aria-hidden className="text-[var(--line-strong)]">/</span> : null}
                {item.href && !last ? (
                  <Link href={item.href} className="transition hover:text-[var(--red-deep)]">
                    {item.label}
                  </Link>
                ) : (
                  <span className={last ? "font-medium text-[var(--text)]" : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
