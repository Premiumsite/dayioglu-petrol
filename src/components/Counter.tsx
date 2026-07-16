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
  duration = 1600,
  className = "",
  delay = 200,
}: Props) {
  const mounted = useRef(true);
  const [value, setValue] = useState(0);

  useEffect(() => {
    mounted.current = true;
    let raf = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        if (!mounted.current) return;
        const progress = Math.min(1, (now - start) / duration);
        const eased = to <= 40 ? progress : 1 - Math.pow(1 - progress, 2.4);
        setValue(to * eased);
        if (progress < 1) raf = requestAnimationFrame(tick);
        else setValue(to);
      };
      raf = requestAnimationFrame(tick);
    }, delay);

    return () => {
      mounted.current = false;
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, duration, delay]);

  return (
    <span className={className}>
      {prefix}
      {Math.round(value).toLocaleString("tr-TR")}
      {suffix}
    </span>
  );
}
