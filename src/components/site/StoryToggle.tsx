"use client";

import { useRef, useState, type ReactNode } from "react";

/** "Read the full story" — expands the founder's story in place, no extra page. */
export function StoryToggle({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (!next) top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div ref={top} className="scroll-mt-28">
      <div
        id="full-story"
        className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        inert={!open}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="full-story"
          className="group inline-flex items-center gap-2 rounded-full bg-brown-ink px-6 py-3.5 font-bold text-cream transition hover:bg-brown"
        >
          {open ? "Show less" : "Read the full story"}
          <svg viewBox="0 0 24 24" aria-hidden className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : "group-hover:translate-y-0.5"}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
