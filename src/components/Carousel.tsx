"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string };

// Auto-sliding photo strip. Swipe on phones, arrows on desktop; pauses on hover/touch/focus.
export function Carousel({ photos, interval = 3500 }: { photos: Photo[]; interval?: number }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const w = (first?.offsetWidth ?? 320) + 16;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    const atStart = el.scrollLeft <= 8;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * w, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => step(1), interval);
    return () => clearInterval(t);
  }, [paused, step, interval]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {photos.map((g, i) => (
          <div key={g.src} className={`relative h-80 shrink-0 snap-start overflow-hidden rounded-[2rem] sm:h-96 ${i % 3 === 1 ? "w-64 sm:w-72" : "w-[26rem] max-w-[85vw]"}`}>
            <Image src={g.src} alt={g.alt} fill sizes="420px" className="object-cover transition duration-700 hover:scale-105" />
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 flex max-w-7xl justify-end gap-2 px-5 sm:px-8">
        <button type="button" onClick={() => step(-1)} aria-label="Previous photos" className="flex size-12 items-center justify-center rounded-full bg-cream/10 text-2xl text-cream transition hover:bg-gold hover:text-brown-ink">‹</button>
        <button type="button" onClick={() => step(1)} aria-label="Next photos" className="flex size-12 items-center justify-center rounded-full bg-cream/10 text-2xl text-cream transition hover:bg-gold hover:text-brown-ink">›</button>
      </div>
    </div>
  );
}
