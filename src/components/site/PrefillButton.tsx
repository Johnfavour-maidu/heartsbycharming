"use client";

import type { ReactNode } from "react";

/** Ticks a form option (radio/checkbox by name + value), then scrolls to the form. */
export function PrefillButton({ target, name, value, className = "", children }: { target: string; name: string; value: string; className?: string; children: ReactNode }) {
  function go() {
    const input = Array.from(document.querySelectorAll<HTMLInputElement>(`#${target} input[name="${name}"]`)).find((i) => i.value === value);
    if (input && !input.checked) {
      input.checked = true;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => input?.focus({ preventScroll: true }), 700);
  }
  return (
    <button type="button" onClick={go} className={className}>
      {children}
    </button>
  );
}
