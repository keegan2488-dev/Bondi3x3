"use client";

import { useEffect, useState } from "react";

export function Countdown({ iso }: { iso: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const target = new Date(iso).getTime();
  const remaining = now == null ? null : Math.max(0, target - now);
  const parts = remaining == null
    ? ["-", "-", "-", "-"]
    : [
        Math.floor(remaining / 86400000),
        Math.floor((remaining / 3600000) % 24),
        Math.floor((remaining / 60000) % 60),
        Math.floor((remaining / 1000) % 60),
      ];
  const labels = ["Days", "Hours", "Minutes", "Seconds"];

  return (
    <div className="clock" aria-label="Countdown to 17 February 2027, Malaysia time">
      {parts.map((part, index) => (
        <div key={labels[index]}>
          <strong aria-hidden={now == null ? undefined : true}>{part}</strong>
          <span>{labels[index]}</span>
        </div>
      ))}
    </div>
  );
}
