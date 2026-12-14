"use client";

import { useActionState, useEffect, useState } from "react";
import { subscribe } from "@/app/actions/forms";

export function NewsletterForm({ source = "footer", stacked = false, inline = false }: { source?: string; stacked?: boolean; inline?: boolean }) {
  const [state, action, pending] = useActionState(subscribe, { ok: false });
  const [t, setT] = useState(0);
  useEffect(() => setT(Date.now()), []);

  if (state.ok) {
    return <p role="status" className="rounded-full bg-cream/10 px-6 py-4 font-semibold text-gold-light">{state.message}</p>;
  }
  return (
    <form action={action} noValidate className="space-y-2">
      <div className={`flex gap-2 ${inline ? "flex-row" : `flex-col gap-3 ${stacked ? "" : "sm:flex-row"}`}`}>
        <input type="hidden" name="_t" value={t} />
        <input type="hidden" name="source" value={source} />
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><input type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
        <label htmlFor={`newsletter-${source}`} className="sr-only">Email address</label>
        <input id={`newsletter-${source}`} name="email" type="email" required placeholder={inline ? "Your email for updates" : "you@example.com"} defaultValue={(state.values?.email as string) ?? ""} aria-invalid={!!state.errors?.email} className={`flex-1 rounded-full bg-cream/10 text-cream ring-1 ring-cream/15 placeholder:text-cream/40 ${inline ? "min-w-0 px-4 py-2.5 text-sm" : stacked ? "px-5 py-3 text-sm" : "px-6 py-4"}`} />
        <button type="submit" disabled={pending} className={`rounded-full bg-gold font-bold text-brown-ink hover:bg-gold-light disabled:opacity-60 ${inline ? "shrink-0 px-4 py-2.5 text-sm" : stacked ? "px-5 py-3 text-sm" : "px-7 py-4"}`}>{pending ? "…" : "Subscribe"}</button>
      </div>
      {(state.errors?.email || state.message) && <p role="alert" className="pl-4 text-sm font-semibold text-red-300">{state.errors?.email ?? state.message}</p>}
    </form>
  );
}
