"use client";

import { createContext, useActionState, useContext, useEffect, useRef, useState } from "react";
import type { FormState } from "@/lib/forms";
import { Arrow, HeartMark } from "@/components/Icons";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;
const Ctx = createContext<{ state: FormState; dark: boolean }>({ state: { ok: false }, dark: false });
export const useFormCtx = () => useContext(Ctx);

export function Form({ action, submitLabel, children, dark = false, successTitle = "Received!" }: { action: Action; submitLabel: string; children: React.ReactNode; dark?: boolean; successTitle?: string }) {
  const [state, formAction, pending] = useActionState(action, { ok: false });
  const [t, setT] = useState(0);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => setT(Date.now()), []);
  useEffect(() => {
    if (state.message) top.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [state]);

  if (state.ok) {
    return (
      <div ref={top} role="status" className={`rounded-[2rem] p-8 text-center sm:p-12 ${dark ? "bg-cream/10 text-cream" : "bg-gold-soft text-brown-ink"}`}>
        <HeartMark className="mx-auto size-12 text-gold" />
        <p className="mt-4 font-display text-3xl font-extrabold">{successTitle}</p>
        <p className={`mx-auto mt-3 max-w-md text-lg ${dark ? "text-cream/80" : "text-brown"}`}>{state.message}</p>
      </div>
    );
  }

  return (
    <Ctx.Provider value={{ state, dark }}>
      <form action={formAction} noValidate className="space-y-5">
        <div ref={top} />
        {state.message && !state.ok && (
          <p role="alert" className="rounded-2xl bg-red-100 px-5 py-3 font-semibold text-red-900">{state.message}</p>
        )}
        <input type="hidden" name="_t" value={t} />
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Leave this empty <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        {children}
        <button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-bold text-brown-ink transition hover:-translate-y-0.5 hover:bg-gold-light disabled:opacity-60">
          {pending ? "Sending…" : <>{submitLabel} <Arrow /></>}
        </button>
      </form>
    </Ctx.Provider>
  );
}
