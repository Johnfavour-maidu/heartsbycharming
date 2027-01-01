"use client";

import Link from "next/link";
import { useState } from "react";
import { registerMember, signInMember } from "@/app/actions/account";
import { Form, useFormCtx } from "@/components/forms/Form";
import { Consent, Input, Row, Select } from "@/components/forms/Fields";

function age(dob: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null;
  const d = new Date(dob + "T00:00:00Z"), t = new Date();
  let a = t.getUTCFullYear() - d.getUTCFullYear();
  const m = t.getUTCMonth() - d.getUTCMonth();
  if (m < 0 || (m === 0 && t.getUTCDate() < d.getUTCDate())) a--;
  return a;
}

function RegisterFields() {
  const { state } = useFormCtx();
  const [role, setRole] = useState(String(state.values?.role ?? "teen"));
  const [dob, setDob] = useState(String(state.values?.dateOfBirth ?? ""));
  const a = age(dob);
  const needsGuardian = role === "teen" && (a === null || a < 18);
  const err = state.errors ?? {};
  return (
    <>
      <fieldset>
        <legend className="mb-2 font-semibold">I am joining as <span className="text-gold">*</span></legend>
        <div className="flex flex-wrap gap-2">
          {[["teen", "A teenager (13–18)"], ["mentor", "A mentor"]].map(([v, l]) => (
            <label key={v} className="cursor-pointer rounded-full bg-white px-4 py-2.5 text-sm font-semibold ring-1 ring-brown/15 transition has-[:checked]:bg-gold has-[:checked]:ring-gold has-[:focus-visible]:ring-2">
              <input type="radio" name="role" value={v} checked={role === v} onChange={() => setRole(v)} className="sr-only" />
              {l}
            </label>
          ))}
        </div>
        {err.role && <p className="mt-1.5 text-sm font-semibold text-red-500">{err.role}</p>}
      </fieldset>
      <Row>
        <Input name="fullName" label="Full name" required autoComplete="name" />
        <div>
          <label htmlFor="dateOfBirth" className="mb-1.5 block font-semibold">Date of birth <span className="text-gold">*</span></label>
          <input id="dateOfBirth" name="dateOfBirth" type="date" required value={dob} onChange={(e) => setDob(e.target.value)} aria-invalid={!!err.dateOfBirth}
            className={`w-full rounded-2xl bg-white px-5 py-3.5 text-base ring-1 ring-brown/15 outline-none focus:ring-2 focus:ring-gold ${err.dateOfBirth ? "!ring-2 !ring-red-500" : ""}`} />
          {err.dateOfBirth && <p className="mt-1.5 text-sm font-semibold text-red-500">{err.dateOfBirth}</p>}
        </div>
      </Row>
      <Row>
        <Input name="email" label="Email" required type="email" autoComplete="email" hint="You'll use this to sign in." />
        <Input name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" hint="Optional" />
      </Row>
      <Row>
        <Input name="city" label="City" required autoComplete="address-level2" />
        <Input name="schoolOrWork" label={role === "mentor" ? "Your work or area of expertise" : "Your school"} required={role === "mentor"} hint={role === "mentor" ? undefined : "Optional"} />
      </Row>
      <Row>
        <Input name="password" label="Create a password" required type="password" autoComplete="new-password" hint="At least 10 characters." />
        <Input name="confirm" label="Type the password again" required type="password" autoComplete="new-password" />
      </Row>
      {needsGuardian && (
        <div className="rounded-2xl bg-sand/70 p-5">
          <p className="font-display text-lg font-extrabold">Parent or guardian</p>
          <p className="mb-4 text-sm text-brown">Because you&rsquo;re under 18, a parent or guardian needs to agree before you join.</p>
          <div className="space-y-5">
            <Row>
              <Input name="guardianName" label="Their full name" required />
              <Select name="guardianRelationship" label="They are my" required options={["Mother", "Father", "Guardian", "Other relative"]} />
            </Row>
            <Row>
              <Input name="guardianPhone" label="Their phone" required type="tel" />
              <Input name="guardianEmail" label="Their email" type="email" hint="Optional" />
            </Row>
            <Consent name="guardianConsent">My parent or guardian has read this and agrees to me creating an account and taking part in Hearts by Charming programmes.</Consent>
          </div>
        </div>
      )}
      <Consent name="termsConsent">
        I agree to the <Link href="/privacy" className="font-semibold underline">privacy policy</Link> and the <Link href="/safeguarding" className="font-semibold underline">safeguarding policy</Link>.
      </Consent>
    </>
  );
}

export function RegisterForm() {
  return (
    <Form action={registerMember} submitLabel="Create my account">
      <RegisterFields />
    </Form>
  );
}

export function SignInForm() {
  return (
    <Form action={signInMember} submitLabel="Sign in">
      <Input name="email" label="Email" required type="email" autoComplete="email" />
      <Input name="password" label="Password" required type="password" autoComplete="current-password" />
    </Form>
  );
}
