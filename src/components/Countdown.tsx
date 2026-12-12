"use client";

import { useEffect, useState } from "react";

// Shows a live countdown only when the event date can be read as a real future date.
export function Countdown({ date }: { date: string }) {
  const target = Date.parse(date);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (Number.isNaN(target) || now === null || target <= now) return null;
  const s = Math.floor((target - now) / 1000);
  const parts = [
    { v: Math.floor(s / 86400), l: "days" },
    { v: Math.floor((s % 86400) / 3600), l: "hours" },
    { v: Math.floor((s % 3600) / 60), l: "mins" },
    { v: s % 60, l: "secs" },
  ];
  return (
    <div className="mt-6 flex gap-3" aria-label="Countdown to the event">
      {parts.map((p) => (
        <div key={p.l} className="min-w-16 rounded-2xl bg-brown-ink px-3 py-2 text-center text-cream">
          <p className="font-display text-2xl font-extrabold tabular-nums">{String(p.v).padStart(2, "0")}</p>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-cream/70">{p.l}</p>
        </div>
      ))}
    </div>
  );
}
