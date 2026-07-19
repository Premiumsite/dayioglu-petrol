import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { sectors } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sektörler",
  description:
    "Otomotivden demir-çeliğe, tekstilden enerjiye Dayıoğlu Petrol’ün hizmet verdiği sektörler.",
};

export default function SectorsPage() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Sektörler</p>
          <h1 className="display mt-4 max-w-3xl text-5xl font-semibold">
            Her sektörün kendi yağlama dili vardır.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--muted)]">
            Klüber benzeri net sektörel ayrımla ilerliyoruz: ihtiyaç aynı görünse bile doğru
            ürün grubu ve spesifikasyon çoğu zaman farklıdır. Aşağıdaki alanlarda stok ve teknik
            destek sağlıyoruz.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s, i) => (
            <Reveal key={s.name} delay={(i % 6) * 40}>
              <Link
                href={s.href}
                className="flex h-full flex-col justify-between border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-[var(--red)]/30 hover:shadow-[var(--shadow-soft)]"
              >
                <div>
                  <span className="display text-3xl font-semibold text-[var(--red)]/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold">{s.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{s.desc}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-[var(--red)]">
                    İlgili çözümlere git →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/kataloglar" className="btn btn-primary">
              Kataloglara git
            </Link>
            <Link href="/iletisim" className="btn btn-ghost">
              Sektörünüze özel sor
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
