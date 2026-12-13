"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Tab = { id: string; label: string; short: string; panel: ReactNode };

/**
 * Volunteer / Mentor / Join tabs on the Get Involved page.
 * Deep-linkable with #volunteer, #mentor or #join (old /get-involved/<slug> URLs redirect there).
 */
export function PathwayTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const box = useRef<HTMLDivElement>(null);

  const select = useCallback(
    (id: string, scroll = false) => {
      if (!tabs.some((t) => t.id === id)) return;
      setActive(id);
      if (scroll) window.setTimeout(() => box.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
    },
    [tabs],
  );

  useEffect(() => {
    const fromHash = () => select(window.location.hash.slice(1), true);
    fromHash();
    window.addEventListener("hashchange", fromHash);
    // Next.js <Link> updates the URL with pushState (no hashchange), so also catch in-page link clicks.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href*='/get-involved#'], a[href^='#']");
      if (!a) return;
      const id = (a.getAttribute("href") ?? "").split("#")[1];
      if (id && tabs.some((t) => t.id === id)) select(id, true);
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
    };
  }, [select, tabs]);

  function choose(id: string) {
    select(id);
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <div ref={box} id="paths" className="scroll-mt-24">
      <div role="tablist" aria-label="Ways to get involved" className="grid gap-3 sm:grid-cols-3">
        {tabs.map((t, i) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => choose(t.id)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
                choose(next.id);
                document.getElementById(`tab-${next.id}`)?.focus();
              }}
              className={`group rounded-[1.75rem] p-6 text-left transition ${
                on ? "bg-brown-ink text-cream shadow-xl ring-2 ring-gold" : "bg-sand/70 text-brown-ink ring-1 ring-brown/10 hover:-translate-y-0.5 hover:bg-sand"
              }`}
            >
              <span className={`font-display text-sm font-extrabold ${on ? "text-gold" : "text-gold-deep"}`}>0{i + 1}</span>
              <span className="mt-1 flex items-center justify-between gap-3 font-display text-2xl font-extrabold">
                {t.label}
                <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full transition ${on ? "bg-gold text-brown-ink" : "bg-brown-ink/10"}`}>
                  {on ? "✓" : "→"}
                </span>
              </span>
              <span className={`mt-1 block text-sm leading-snug ${on ? "text-cream/70" : "text-brown"}`}>{t.short}</span>
            </button>
          );
        })}
      </div>

      {tabs.map((t) => (
        <div key={t.id} id={`panel-${t.id}`} role="tabpanel" aria-labelledby={`tab-${t.id}`} hidden={t.id !== active} className="mt-6 anim-rise">
          {t.panel}
        </div>
      ))}
    </div>
  );
}
