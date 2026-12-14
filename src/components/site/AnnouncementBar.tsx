"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const EVT = "hbc-announce-change";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
};
const read = (key: string) => {
  try {
    return localStorage.getItem(key) === "closed";
  } catch {
    return false;
  }
};

/** Gold announcement strip. Visitors can close it; it stays closed until the announcement text changes. */
export function AnnouncementBar({ text, linkText, href }: { text: string; linkText?: string; href?: string }) {
  const key = `hbc-announce:${text}|${linkText ?? ""}`;
  const hidden = useSyncExternalStore(subscribe, () => read(key), () => false);

  if (hidden || !text) return null;

  function close() {
    try {
      localStorage.setItem(key, "closed");
    } catch {}
    window.dispatchEvent(new Event(EVT));
  }

  return (
    <div className="relative bg-gold px-10 py-2 text-center text-[13px] font-semibold text-brown-ink">
      {text}
      {linkText && href && (
        <>
          {" — "}
          <Link href={href} className="underline underline-offset-4">{linkText}</Link>
        </>
      )}
      <button
        type="button"
        onClick={close}
        aria-label="Close announcement"
        className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-base leading-none text-brown-ink/70 transition hover:bg-brown-ink/10 hover:text-brown-ink"
      >
        ×
      </button>
    </div>
  );
}
