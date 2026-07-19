"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  delay?: number;
};

export function Counter({
  to,
  suffix = "",
  prefix = "",
  duration = 2200,
  className = "",
  delay = 80,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let timer = 0;
    let mounted = true;

    const run = () => {
      if (started.current || !mounted) return;
      started.current = true;
      setValue(0);
      timer = window.setTimeout(() => {
        const t0 = performance.now();
        const tick = (now: number) => {
          if (!mounted) return;
          const p = Math.min(1, (now - t0) / duration);
          // Smooth ease-out — starts near 0, climbs visibly to `to`
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(to * eased);
          if (p < 1) raf = requestAnimationFrame(tick);
          else setValue(to);
        };
        raf = requestAnimationFrame(tick);
      }, delay);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);

    return () => {
      mounted = false;
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {Math.round(value).toLocaleString("tr-TR")}
      {suffix}
    </span>
  );
}
