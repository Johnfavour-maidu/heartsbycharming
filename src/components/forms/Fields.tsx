"use client";

import { useFormCtx } from "./Form";

const base = (dark: boolean, err?: string) =>
  `w-full rounded-2xl px-5 py-3.5 text-base outline-none transition focus:ring-2 focus:ring-gold ${
    dark ? "bg-cream/10 text-cream placeholder:text-cream/40 ring-1 ring-cream/15" : "bg-white text-brown-ink placeholder:text-brown/40 ring-1 ring-brown/15"
  } ${err ? "!ring-2 !ring-red-500" : ""}`;

function Label({ htmlFor, children, required, hint }: { htmlFor: string; children: React.ReactNode; required?: boolean; hint?: string }) {
  const { dark } = useFormCtx();
  return (
    <label htmlFor={htmlFor} className={`mb-1.5 block font-semibold ${dark ? "text-cream" : "text-brown-ink"}`}>
      {children} {required && <span className="text-gold">*</span>}
      {hint && <span className={`block text-sm font-normal ${dark ? "text-cream/60" : "text-brown/70"}`}>{hint}</span>}
    </label>
  );
}

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-red-500">{msg}</p> : null;
}

type Common = { name: string; label: string; required?: boolean; hint?: string; className?: string };

export function Input({ name, label, required, hint, type = "text", placeholder, autoComplete, className = "" }: Common & { type?: string; placeholder?: string; autoComplete?: string }) {
  const { state, dark } = useFormCtx();
  const err = state.errors?.[name];
  return (
    <div className={className}>
      <Label htmlFor={name} required={required} hint={hint}>{label}</Label>
      <input id={name} name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} defaultValue={(state.values?.[name] as string) ?? ""} aria-invalid={!!err} aria-describedby={err ? `${name}-err` : undefined} className={base(dark, err)} />
      <Err id={name} msg={err} />
    </div>
  );
}

export function Textarea({ name, label, required, hint, rows = 4, placeholder, className = "" }: Common & { rows?: number; placeholder?: string }) {
  const { state, dark } = useFormCtx();
  const err = state.errors?.[name];
  return (
    <div className={className}>
      <Label htmlFor={name} required={required} hint={hint}>{label}</Label>
      <textarea id={name} name={name} rows={rows} placeholder={placeholder} defaultValue={(state.values?.[name] as string) ?? ""} aria-invalid={!!err} aria-describedby={err ? `${name}-err` : undefined} className={base(dark, err)} />
      <Err id={name} msg={err} />
    </div>
  );
}

export function Select({ name, label, required, hint, options, className = "" }: Common & { options: string[] }) {
  const { state, dark } = useFormCtx();
  const err = state.errors?.[name];
  return (
    <div className={className}>
      <Label htmlFor={name} required={required} hint={hint}>{label}</Label>
      <select id={name} name={name} defaultValue={(state.values?.[name] as string) ?? ""} aria-invalid={!!err} aria-describedby={err ? `${name}-err` : undefined} className={`${base(dark, err)} appearance-none`}>
        <option value="" disabled>Choose…</option>
        {options.map((o) => <option key={o} value={o} className="text-brown-ink">{o}</option>)}
      </select>
      <Err id={name} msg={err} />
    </div>
  );
}

export function Choices({ name, label, required, hint, options, multiple = false, className = "" }: Common & { options: string[]; multiple?: boolean }) {
  const { state, dark } = useFormCtx();
  const err = state.errors?.[name];
  const prev = state.values?.[name];
  const picked = Array.isArray(prev) ? prev : prev ? [prev] : [];
  return (
    <fieldset className={className} aria-describedby={err ? `${name}-err` : undefined}>
      <legend className={`mb-2 font-semibold ${dark ? "text-cream" : "text-brown-ink"}`}>
        {label} {required && <span className="text-gold">*</span>}
        {hint && <span className={`block text-sm font-normal ${dark ? "text-cream/60" : "text-brown/70"}`}>{hint}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className={`cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold ring-1 transition has-[:checked]:bg-gold has-[:checked]:text-brown-ink has-[:checked]:ring-gold has-[:focus-visible]:ring-2 ${dark ? "bg-cream/5 text-cream ring-cream/20" : "bg-white text-brown-ink ring-brown/15"} ${err ? "!ring-red-500" : ""}`}>
            <input type={multiple ? "checkbox" : "radio"} name={name} value={o} defaultChecked={picked.includes(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      <Err id={name} msg={err} />
    </fieldset>
  );
}

export function Consent({ name, children }: { name: string; children: React.ReactNode }) {
  const { state, dark } = useFormCtx();
  const err = state.errors?.[name];
  return (
    <div>
      <label className={`flex cursor-pointer items-start gap-3 ${dark ? "text-cream/85" : "text-brown"}`}>
        <input type="checkbox" name={name} value="yes" defaultChecked={state.values?.[name] === "yes"} aria-invalid={!!err} className="mt-1 size-5 shrink-0 accent-[#be9b30]" />
        <span>{children}</span>
      </label>
      <Err id={name} msg={err} />
    </div>
  );
}

export function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-5 sm:grid-cols-2">{children}</div>;
}
