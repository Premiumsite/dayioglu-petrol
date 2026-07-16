"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { brands, company, nav } from "@/lib/content";
import { getCategoriesByBrand, type Product } from "@/lib/products";

const megaBrands: { slug: Product["brand"]; name: string; weight: "hero" | "side" }[] = [
  { slug: "petrol-ofisi", name: "Petrol Ofisi Ürünleri", weight: "hero" },
  { slug: "texol", name: "Texol Chemical", weight: "side" },
  { slug: "petrofer", name: "Petrofer", weight: "side" },
  { slug: "tarmond", name: "Tarmond", weight: "side" },
];

function goHomeTop() {
  if (typeof window === "undefined") return;
  if (window.location.pathname === "/") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={() => {
        onNavigate?.();
        goHomeTop();
      }}
      className="flex min-w-0 items-center gap-2.5 group sm:gap-3"
      aria-label="Dayıoğlu"
    >
      <span className="logo-mark relative grid h-10 w-10 shrink-0 place-items-center sm:h-11 sm:w-11">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logos/dayioglu-mark.svg"
          alt=""
          className="h-9 w-9 transition-transform duration-500 group-hover:scale-105 sm:h-10 sm:w-10"
        />
      </span>
      <span
        className="display block truncate text-[1.3rem] font-semibold tracking-tight text-[var(--text)] sm:text-[1.45rem]"
        style={{ fontFamily: "var(--font-display), system-ui" }}
      >
        Dayıo
        <span className="relative inline-block">
          ğ
          <span
            aria-hidden
            className="absolute left-1/2 top-[-0.18em] h-[2px] w-[0.55em] -translate-x-1/2 rounded-full bg-[var(--red)]"
          />
        </span>
        lu
      </span>
    </Link>
  );
}

function ProductsMega({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mega-panel overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)]">
      <div className="grid gap-0 lg:grid-cols-[1.35fr_0.55fr_0.55fr_0.55fr]">
        {megaBrands.map((b) => {
          const cats = getCategoriesByBrand(b.slug);
          return (
            <div
              key={b.slug}
              className={`border-b border-[var(--line)] p-5 lg:border-b-0 lg:border-r lg:last:border-r-0 ${
                b.weight === "hero" ? "bg-[var(--cream)] lg:bg-[linear-gradient(180deg,#faf7f2,#fff)]" : ""
              }`}
            >
              <Link
                href={`/urunler/${b.slug}`}
                onClick={onNavigate}
                className="group mb-3 flex items-baseline justify-between gap-2"
              >
                <span
                  className={`font-semibold tracking-tight ${
                    b.weight === "hero" ? "text-base text-[var(--red-deep)]" : "text-sm text-[var(--text)]"
                  }`}
                >
                  {b.name}
                </span>
                {b.weight === "hero" && (
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
                    Ana portföy
                  </span>
                )}
              </Link>
              <ul className={`space-y-1.5 ${b.weight === "hero" ? "columns-2 gap-x-6" : ""}`}>
                {cats.map((c) => (
                  <li key={c.slug} className="break-inside-avoid">
                    <Link
                      href={`/urunler/${b.slug}/${c.slug}`}
                      onClick={onNavigate}
                      className="block py-0.5 text-[13px] text-[var(--muted)] transition hover:text-[var(--red)]"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--surface-2)] px-5 py-3">
        <Link
          href="/karsilastirma"
          onClick={onNavigate}
          className="text-sm font-semibold text-[var(--red-deep)] hover:text-[var(--red)]"
        >
          Karşılaştırma Tablosu →
        </Link>
        <Link
          href="/urunler"
          onClick={onNavigate}
          className="text-sm font-medium text-[var(--muted)] hover:text-[var(--text)]"
        >
          Tüm ürünler
        </Link>
      </div>
    </div>
  );
}

function MobileNav({ onClose }: { onClose: () => void }) {
  const [urunOpen, setUrunOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--red-deep)]">Menü</p>
        <button
          type="button"
          onClick={onClose}
          className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-white"
          aria-label="Menüyü kapat"
        >
          <span className="relative block h-3.5 w-5">
            <span className="absolute left-0 top-1.5 h-0.5 w-full rotate-45 bg-[var(--text)]" />
            <span className="absolute left-0 top-1.5 h-0.5 w-full -rotate-45 bg-[var(--text)]" />
          </span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobil menü">
        {nav.map((item) => {
          if (item.href === "/urunler") {
            return (
              <div key={item.href} className="mb-2 border-b border-[var(--line)] pb-3">
                <div className="flex items-center gap-2">
                  <Link
                    href="/urunler"
                    onClick={onClose}
                    className="flex-1 rounded-xl px-2 py-3 text-base font-semibold text-[var(--text)]"
                  >
                    Ürünler
                  </Link>
                  <button
                    type="button"
                    onClick={() => setUrunOpen((v) => !v)}
                    className="rounded-full border border-[var(--line)] px-3 py-2 text-xs font-semibold text-[var(--muted)]"
                    aria-expanded={urunOpen}
                  >
                    {urunOpen ? "Gizle" : "Liste"}
                  </button>
                </div>
                {urunOpen && (
                  <div className="mt-1 space-y-3 rounded-xl bg-[var(--cream)] p-3">
                    {megaBrands.map((b) => {
                      const cats = getCategoriesByBrand(b.slug);
                      return (
                        <div key={b.slug}>
                          <Link
                            href={`/urunler/${b.slug}`}
                            onClick={onClose}
                            className="block text-sm font-semibold text-[var(--red-deep)]"
                          >
                            {b.name}
                          </Link>
                          <ul className="mt-1.5 space-y-1">
                            {cats.slice(0, b.weight === "hero" ? 8 : 5).map((c) => (
                              <li key={c.slug}>
                                <Link
                                  href={`/urunler/${b.slug}/${c.slug}`}
                                  onClick={onClose}
                                  className="block py-1 text-[13px] text-[var(--muted)]"
                                >
                                  {c.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                    <Link
                      href="/karsilastirma"
                      onClick={onClose}
                      className="block pt-1 text-sm font-semibold text-[var(--red)]"
                    >
                      Karşılaştırma Tablosu →
                    </Link>
                  </div>
                )}
              </div>
            );
          }

          if (item.children) {
            return (
              <div key={item.href} className="mb-2 border-b border-[var(--line)] pb-3">
                <p className="px-2 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                  Markalar
                </p>
                {item.children.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    onClick={onClose}
                    className="block rounded-xl px-2 py-2.5 text-base font-medium"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                onClose();
                if (item.href === "/") goHomeTop();
              }}
              className="block rounded-xl px-2 py-3 text-base font-medium border-b border-[var(--line)]"
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[var(--line)] bg-white p-4">
        <a
          href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`}
          className="mb-3 block text-center text-sm font-semibold text-[var(--text)]"
        >
          {company.phone}
        </a>
        <Link href="/teklif" onClick={onClose} className="btn btn-primary w-full">
          Teklif Al
        </Link>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container flex h-full items-center justify-between gap-3">
          <Logo />

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Ana menü">
            {nav.map((item) => {
              if (item.href === "/urunler") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <Link
                      href="/urunler"
                      className="rounded-full px-3.5 py-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
                      aria-expanded={productsOpen}
                    >
                      Ürünler
                    </Link>
                    <div
                      className={`absolute left-1/2 top-full z-50 w-[min(92vw,980px)] -translate-x-[42%] pt-3 transition ${
                        productsOpen ? "visible opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      <ProductsMega />
                    </div>
                  </div>
                );
              }

              if (item.children) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setBrandsOpen(true)}
                    onMouseLeave={() => setBrandsOpen(false)}
                  >
                    <button
                      type="button"
                      className="rounded-full px-3.5 py-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
                      aria-expanded={brandsOpen}
                    >
                      Markalar
                    </button>
                    <div
                      className={`absolute left-0 top-full min-w-[240px] pt-2 transition ${
                        brandsOpen ? "visible opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] shadow-xl">
                        {brands.map((b) => (
                          <Link
                            key={b.slug}
                            href={`/markalar/${b.slug}`}
                            className="block border-b border-[var(--line)] px-4 py-3 last:border-0 hover:bg-[var(--red-soft)]"
                          >
                            <span className="block text-sm font-semibold">{b.name}</span>
                            <span className="mt-0.5 block text-xs text-[var(--muted)]">{b.scope}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={item.href === "/" ? goHomeTop : undefined}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${company.phone.replace(/\s|\(|\)/g, "")}`}
              className="text-sm text-[var(--muted)] hover:text-[var(--text)]"
            >
              {company.phone}
            </a>
            <Link href="/teklif" className="btn btn-primary">
              Teklif Al
            </Link>
          </div>

          <button
            type="button"
            className="relative z-[1] grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] bg-white shadow-sm lg:hidden"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-0.5 w-full bg-[var(--text)] transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full bg-[var(--text)] transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-full bg-[var(--text)] transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Portal-like sibling: outside backdrop-filter header so fixed overlay works */}
      {open && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-[var(--ink)]/35 backdrop-blur-[2px]"
            aria-label="Menüyü kapat"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(100%,380px)] flex-col bg-[var(--bg)] shadow-2xl">
            <MobileNav onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
