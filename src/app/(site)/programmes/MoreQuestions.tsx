"use client";

import { useState, type ReactNode } from "react";

export default function MoreQuestions({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div id="more-programme-questions" hidden={!expanded}>
        {children}
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="more-programme-questions"
        onClick={() => setExpanded(!expanded)}
        className="mt-6 cursor-pointer rounded-full bg-gold px-7 py-4 font-bold text-brown-ink hover:bg-gold-light"
      >
        {expanded ? "Show fewer" : "Load more"}
      </button>
    </>
  );
}
