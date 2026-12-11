"use client";

import { useActionState, useState } from "react";
import { startDonation } from "@/app/actions/donate";
import { HeartMark } from "@/components/Icons";

const presets = [5000, 10000, 20000, 50000];

export function DonationForm() {
  const [state, action, pending] = useActionState(startDonation, { ok: false });
  const [amount, setAmount] = useState<number | null>(10000);
  const field = "w-full rounded-2xl bg-cream/10 px-5 py-3.5 text-cream ring-1 ring-cream/15 placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-gold";
  return (
    <form action={action} className="space-y-5 rounded-[2rem] bg-cream/5 p-6 ring-1 ring-cream/10 sm:p-8">
      {state.message && <p role="alert" className="rounded-2xl bg-red-100 px-5 py-3 font-semibold text-red-900">{state.message}</p>}
      <fieldset>
        <legend className="mb-3 font-semibold">Choose an amount</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {presets.map((p) => (
            <label key={p} className="cursor-pointer rounded-2xl px-4 py-4 text-center font-display text-xl font-extrabold ring-1 ring-cream/20 transition has-[:checked]:bg-gold has-[:checked]:text-brown-ink has-[:checked]:ring-gold">
              <input type="radio" name="amount" value={p} checked={amount === p} onChange={() => setAmount(p)} className="sr-only" />
              ₦{p.toLocaleString("en-NG")}
            </label>
          ))}
        </div>
        <label className="mt-3 block text-sm font-semibold">Or enter another amount (₦)
          <input name="customAmount" inputMode="numeric" placeholder="e.g. 15000" onChange={(e) => setAmount(e.target.value ? null : 10000)} defaultValue={(state.values?.customAmount as string) ?? ""} className={`mt-1.5 ${field}`} />
        </label>
        {state.errors?.amount && <p className="mt-1.5 text-sm font-semibold text-red-300">{state.errors.amount}</p>}
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">Your name <span className="font-normal text-cream/60">(optional)</span>
          <input name="name" autoComplete="name" defaultValue={(state.values?.name as string) ?? ""} className={`mt-1.5 ${field}`} />
        </label>
        <label className="block text-sm font-semibold">Email for your receipt <span className="text-gold">*</span>
          <input name="email" type="email" required autoComplete="email" defaultValue={(state.values?.email as string) ?? ""} className={`mt-1.5 ${field}`} />
          {state.errors?.email && <span className="mt-1.5 block text-sm font-semibold text-red-300">{state.errors.email}</span>}
        </label>
      </div>
      <label className="block text-sm font-semibold">A note for the team <span className="font-normal text-cream/60">(optional)</span>
        <input name="message" maxLength={300} defaultValue={(state.values?.message as string) ?? ""} className={`mt-1.5 ${field}`} />
      </label>
      <button disabled={pending} className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-4 font-bold text-brown-ink hover:bg-gold-light disabled:opacity-60">
        <HeartMark className="size-4" /> {pending ? "Taking you to secure checkout…" : "Give securely with Paystack"}
      </button>
      <p className="text-center text-xs text-cream/60">Payments are processed securely by Paystack. We never see or store your card details.</p>
    </form>
  );
}
