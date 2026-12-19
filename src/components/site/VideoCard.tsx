"use client";

import { useState } from "react";
import type { Video } from "@/content/videos";

// Shows a still from a Google Drive video with a play button, and only loads Drive's player when clicked,
// so pages with several videos stay fast.
export function VideoCard({ video, className = "", dark = false }: { video: Video; className?: string; dark?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const portrait = video.orientation === "portrait";
  const label = `Play video: ${video.who}, ${video.context} (${video.duration})`;

  return (
    <figure className={className}>
      <div className={`relative overflow-hidden rounded-[1.75rem] bg-brown-ink shadow-xl ${portrait ? "aspect-[9/16]" : "aspect-video"}`}>
        {playing ? (
          <iframe
            src={`https://drive.google.com/file/d/${video.id}/preview`}
            title={`${video.who}, ${video.context}`}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={label} className="group absolute inset-0 size-full cursor-pointer">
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
        )}
      </div>
      <figcaption className="mt-3 px-1">
        <span className="block font-display text-base font-extrabold leading-tight">{video.who}</span>
        <span className={`block text-xs font-semibold ${dark ? "text-cream/60" : "opacity-70"}`}>{video.context}</span>
      </figcaption>
    </figure>
  );
}
