"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";

type Photo = { src: string; alt: string; width: number; height: number; album?: string };

const PAGE = 12;

export function GalleryGrid({ photos: all, albums = [], caption = "" }: { photos: Photo[]; albums?: readonly string[]; caption?: string }) {
  const [album, setAlbum] = useState("All");
  const [shown, setShown] = useState(PAGE);
  const photos = album === "All" ? all : all.filter((p) => p.album === album);
  const visible = photos.slice(0, shown);
  const [i, setI] = useState<number | null>(null);
  const close = useCallback(() => setI(null), []);
  const step = useCallback((d: number) => setI((v) => (v === null ? v : (v + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (i === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [i, close, step]);

  function pick(a: string) {
    setAlbum(a);
    setShown(PAGE);
  }

  return (
    <>
      {albums.length > 0 && (
        <div role="tablist" aria-label="Photo albums" className="mb-8 flex flex-wrap gap-2">
          {["All", ...albums].map((a) => {
            const n = a === "All" ? all.length : all.filter((p) => p.album === a).length;
            const on = a === album;
            return (
              <button
                key={a}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => pick(a)}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${on ? "bg-brown-ink text-cream" : "bg-sand/70 text-brown-ink ring-1 ring-brown/10 hover:bg-sand"}`}
              >
                {a} <span className={on ? "text-gold" : "text-brown/60"}>{n}</span>
              </button>
            );
          })}
        </div>
      )}
      <div key={album} className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {visible.map((p, k) => (
          <Reveal key={p.src} variant="zoom" delay={(k % 4) * 80} className="break-inside-avoid">
          <button type="button" onClick={() => setI(k)} className="group block w-full overflow-hidden rounded-3xl focus-visible:outline-offset-2" aria-label={`Open photo: ${p.alt}`}>
            <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw" className="h-auto w-full transition duration-500 group-hover:scale-105" />
          </button>
          </Reveal>
        ))}
      </div>

      {shown < photos.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((v) => v + PAGE)}
            className="inline-flex items-center gap-2 rounded-full bg-brown-ink px-7 py-4 font-bold text-cream transition hover:-translate-y-0.5 hover:bg-brown"
          >
            Show more photos <span className="text-gold">({photos.length - shown} more)</span>
          </button>
        </div>
      )}

      {i !== null && (
        <div role="dialog" aria-modal="true" aria-label={photos[i].alt} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={close}>
          <figure className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[i].src} alt={photos[i].alt} width={photos[i].width} height={photos[i].height} sizes="90vw" className="max-h-[80vh] w-auto rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center">
              <span className="block font-display text-lg font-bold text-cream">{photos[i].alt}</span>
              <span className="mt-0.5 block text-sm text-cream/65">
                {[caption, photos[i].album].filter(Boolean).join(" · ")} · {i + 1} of {photos.length}
              </span>
            </figcaption>
          </figure>
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-cream/15 text-2xl text-cream hover:bg-cream/25">×</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/15 text-2xl text-cream hover:bg-cream/25">‹</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/15 text-2xl text-cream hover:bg-cream/25">›</button>
        </div>
      )}
    </>
  );
}
