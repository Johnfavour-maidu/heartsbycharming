"use client";

import { useActionState, useEffect, useState } from "react";
import { subscribe } from "@/app/actions/forms";

export function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [state, action, pending] = useActionState(subscribe, { ok: false });
  const [t, setT] = useState(0);
  useEffect(() => setT(Date.now()), []);

  if (state.ok) {
    return <p role="status" className="rounded-full bg-cream/10 px-6 py-4 font-semibold text-gold-light">{state.message}</p>;
  }
  return (
    <form action={action} noValidate className="space-y-2">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input type="hidden" name="_t" value={t} />
        <input type="hidden" name="source" value={source} />
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><input type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
        <label htmlFor={`newsletter-${source}`} className="sr-only">Email address</label>
        <input id={`newsletter-${source}`} name="email" type="email" required placeholder="you@example.com" defaultValue={(state.values?.email as string) ?? ""} aria-invalid={!!state.errors?.email} className="flex-1 rounded-full bg-cream/10 px-6 py-4 text-cream ring-1 ring-cream/15 placeholder:text-cream/40" />
        <button type="submit" disabled={pending} className="rounded-full bg-gold px-7 py-4 font-bold text-brown-ink hover:bg-gold-light disabled:opacity-60">{pending ? "…" : "Subscribe"}</button>
      </div>
      {(state.errors?.email || state.message) && <p role="alert" className="pl-4 text-sm font-semibold text-red-300">{state.errors?.email ?? state.message}</p>}
    </form>
  );
}
