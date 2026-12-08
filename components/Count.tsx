"use client";

import { useEffect, useRef, useState } from "react";

export function Count({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [shown, setShown] = useState(0);
  const [pop, setPop] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(value);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPop(true);
        const started = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - started) / 1100);
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          setShown(value * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [value]);

  const text = decimals ? shown.toFixed(decimals) : String(Math.round(shown));
  return (
    <span ref={ref} className={pop ? "pop" : undefined}>
      {text}
      {suffix}
    </span>
  );
}
