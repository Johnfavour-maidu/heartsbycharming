"use client";

import { useActionState, useEffect, useState } from "react";
import { subscribe } from "@/app/actions/forms";

export function NewsletterForm({ source = "footer", compact = false }: { source?: string; compact?: boolean }) {
  const pad = compact ? "px-5 py-2.5 text-sm" : "px-6 py-4";
  const [state, action, pending] = useActionState(subscribe, { ok: false });
  const [t, setT] = useState(0);
  useEffect(() => setT(Date.now()), []);

  if (state.ok) {
    return <p role="status" className={`rounded-full bg-cream/10 ${pad} font-semibold text-gold-light`}>{state.message}</p>;
  }
  return (
    <form action={action} noValidate className="space-y-2">
      <div className={`flex gap-2 ${compact ? "flex-row" : "flex-col gap-3 sm:flex-row"}`}>
        <input type="hidden" name="_t" value={t} />
        <input type="hidden" name="source" value={source} />
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><input type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
        <label htmlFor={`newsletter-${source}`} className="sr-only">Email address</label>
        <input id={`newsletter-${source}`} name="email" type="email" required placeholder="you@example.com" defaultValue={(state.values?.email as string) ?? ""} aria-invalid={!!state.errors?.email} className={`min-w-0 flex-1 rounded-full bg-cream/10 ${pad} text-cream ring-1 ring-cream/15 placeholder:text-cream/40`} />
        <button type="submit" disabled={pending} className={`shrink-0 rounded-full bg-gold font-bold text-brown-ink hover:bg-gold-light disabled:opacity-60 ${compact ? "px-5 py-2.5 text-sm" : "px-7 py-4"}`}>{pending ? "…" : "Subscribe"}</button>
      </div>
      {(state.errors?.email || state.message) && <p role="alert" className="pl-4 text-sm font-semibold text-red-300">{state.errors?.email ?? state.message}</p>}
    </form>
  );
}
