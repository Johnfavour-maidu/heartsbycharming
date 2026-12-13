"use client";

import { Reveal } from "@/components/Reveal";

/** Topic chips that pre-select the matching topic in the booking form and jump to it. */
export function TopicChips({ topics }: { topics: readonly string[] }) {
  function pick(topic: string) {
    const input = Array.from(document.querySelectorAll<HTMLInputElement>('#book input[name="topic"]')).find((i) => i.value === topic);
    if (input) {
      input.checked = true;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => input?.focus({ preventScroll: true }), 700);
  }

  return (
    <ul className="mt-8 flex flex-wrap gap-2">
      {topics.map((t, i) => (
        <Reveal as="li" variant="zoom" delay={i * 50} key={t}>
          <button
            type="button"
            onClick={() => pick(t)}
            className="group inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2.5 font-semibold transition hover:bg-gold hover:text-brown-ink"
          >
            {t}
            <span aria-hidden className="text-gold transition group-hover:translate-x-0.5 group-hover:text-brown-ink">→</span>
          </button>
        </Reveal>
      ))}
    </ul>
  );
}
