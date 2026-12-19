"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Video } from "@/content/videos";

// Shows a still from a Google Drive video with a play button. Clicking opens Drive's player in a large
// pop-up, because Drive's player doesn't lay out properly inside small cards. The player only loads on click.
export function VideoCard({ video, className = "", dark = false }: { video: Video; className?: string; dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const portrait = video.orientation === "portrait";
  const label = `Play video: ${video.who}, ${video.context} (${video.duration})`;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; };
  }, [open]);

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={label}
        className={`group relative block w-full cursor-pointer overflow-hidden rounded-[1.75rem] bg-brown-ink shadow-xl ${portrait ? "aspect-[9/16]" : "aspect-video"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://lh3.googleusercontent.com/d/${video.id}=w${portrait ? 540 : 1280}`}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-brown-ink/70 via-transparent to-transparent" />
        <span aria-hidden className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-brown-ink shadow-lg transition group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor"><path d="M7 4.5v15l12-7.5Z" /></svg>
        </span>
        <span aria-hidden className="absolute bottom-3 right-3 rounded-full bg-brown-ink/80 px-2.5 py-1 text-xs font-bold text-cream">{video.duration}</span>
      </button>
      <figcaption className="mt-3 px-1">
        <span className="block font-display text-base font-extrabold leading-tight">{video.who}</span>
        <span className={`block text-xs font-semibold ${dark ? "text-cream/60" : "opacity-70"}`}>{video.context}</span>
      </figcaption>

      {open && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${video.who}, ${video.context}`}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brown-ink/90 p-4 backdrop-blur-sm"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative flex flex-col items-center">
            <div
              className="overflow-hidden rounded-2xl bg-black shadow-2xl"
              style={portrait
                ? { height: "min(84vh, calc((100vw - 2rem) * 16 / 9))", aspectRatio: "9 / 16" }
                : { width: "min(92vw, 1100px)", aspectRatio: "16 / 9" }}
            >
              <iframe
                src={`https://drive.google.com/file/d/${video.id}/preview`}
                title={`${video.who}, ${video.context}`}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
            <p className="mt-3 text-center text-sm font-semibold text-cream">{video.who} · <span className="text-cream/70">{video.context}</span></p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              autoFocus
              className="absolute -top-3 -right-3 grid size-10 place-items-center rounded-full bg-gold text-brown-ink shadow-lg"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
        </div>,
        document.body,
      )}
    </figure>
  );
}
