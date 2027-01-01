"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Arrow, Chevron, HeartMark } from "@/components/Icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (item: { href: string; children?: readonly { href: string }[] }) =>
    [item.href, ...(item.children ?? []).map((c) => c.href)].some((h) => (h === "/" ? pathname === "/" : pathname.startsWith(h.split("#")[0])));

  return (
    <header className="sticky top-0 z-40 bg-brown-ink text-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Link href="/" aria-label="Hearts by Charming home" className="shrink-0">
          <Image src="/brand/logo-light.png" alt="Hearts by Charming" width={1308} height={501} priority className="h-10 w-auto sm:h-11" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 text-[15px] font-semibold text-cream/85">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-2 transition hover:bg-cream/10 hover:text-cream ${isActive(item) ? "text-gold-light" : ""}`}
                >
                  {item.label}
                  {item.children && <Chevron className="size-3.5 text-gold" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-72 rounded-2xl bg-cream p-2 shadow-2xl">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link href={c.href} className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brown-deep hover:bg-gold-soft">
                            {c.label}
                            <Arrow className="size-3.5 opacity-50" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/account" className={`hidden rounded-full px-4 py-2.5 text-sm font-semibold ring-1 ring-cream/20 transition hover:bg-cream/10 sm:inline-flex ${pathname.startsWith("/account") ? "text-gold-light" : "text-cream/85"}`}>
            My account
          </Link>
          <Link href="/donate" className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-brown-ink transition hover:bg-gold-light">
            <HeartMark className="size-4" /> Donate
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-full bg-cream/10 lg:hidden"
          >
            {open ? (
              <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 5 10 10M15 5 5 15" strokeLinecap="round" /></svg>
            ) : (
              <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" /></svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full h-[calc(100svh-68px)] overflow-y-auto overscroll-contain border-t border-cream/10 bg-brown-ink px-5 pb-24 pt-4 lg:hidden">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.label} className="border-b border-cream/10">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      aria-expanded={expanded === item.label}
                      className="flex w-full items-center justify-between py-4 font-display text-2xl font-bold"
                    >
                      {item.label}
                      <Chevron className={`size-5 text-gold transition ${expanded === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {expanded === item.label && (
                      <ul className="pb-4">
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <Link href={c.href} className="block rounded-xl px-3 py-2.5 font-semibold text-cream/80 hover:bg-cream/10">{c.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={item.href} className="block py-4 font-display text-2xl font-bold">{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
          <Link href="/account" className="mt-8 flex items-center justify-center rounded-full py-4 font-bold text-cream ring-1 ring-cream/25">
            My account · Sign in
          </Link>
          <Link href="/donate" className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gold py-4 font-bold text-brown-ink">
            <HeartMark className="size-4" /> Donate
          </Link>
        </div>
      )}
    </header>
  );
}
