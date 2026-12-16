"use client";

import Image from "next/image";
import { useActionState } from "react";
import { login } from "@/app/actions/admin";

export function LoginForm({demo=false}:{demo?:boolean}={}) {
  const [state, action, pending] = useActionState(login, { ok: false });
  return (
    <main className="flex min-h-svh items-center justify-center bg-brown-ink px-5">
      <form action={action} className="w-full max-w-sm rounded-[2rem] bg-cream p-8 shadow-2xl">
        <Image src="/brand/logo.png" alt="Hearts by Charming" width={1308} height={501} className="h-12 w-auto" />
        <h1 className="mt-6 font-display text-2xl font-extrabold">Admin sign in</h1>
        <input type="hidden" name="demo" value={demo?"1":"0"} /><label className="mt-5 block font-semibold">Staff email <span className="block text-sm font-normal">Owner, leave this blank.</span><input className="mt-2 w-full rounded-2xl bg-white p-3" name="email" type="email" autoComplete="username"/></label>
        <label htmlFor="password" className="mt-6 block font-semibold">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="mt-1.5 w-full rounded-2xl bg-white px-5 py-3.5 ring-1 ring-brown/15 focus:outline-none focus:ring-2 focus:ring-gold" />
        {state.message && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{state.message}</p>}
        <button type="submit" disabled={pending} className="mt-6 w-full rounded-full bg-gold py-3.5 font-bold text-brown-ink hover:bg-gold-light disabled:opacity-60">{pending ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}

