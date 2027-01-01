"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import type { FormState } from "@/lib/forms";
import { db } from "@/lib/db";
import { records } from "@/lib/website";
import { CONSENT_AGE, TEEN_AGES, ageOn, createMember, currentMember, emailTaken, endMemberSession, signIn } from "@/lib/members";

const phone = z.string().trim().min(7, "Please enter a valid phone number").max(20, "Please enter a valid phone number").regex(/^[+\d][\d\s()-]+$/, "Please enter a valid phone number");
const name = z.string().trim().min(2, "Please enter a name").max(80);
const email = z.string().trim().toLowerCase().email("Please enter a valid email address").max(120);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please enter your date of birth");

const registerSchema = z
  .object({
    role: z.enum(["teen", "mentor"], { message: "Please choose teen or mentor" }),
    fullName: name,
    email,
    phone: z.union([phone, z.literal("")]),
    dateOfBirth: date,
    city: z.string().trim().min(2, "Please enter your city").max(100),
    schoolOrWork: z.string().trim().max(150),
    password: z.string().min(10, "Use at least 10 characters").max(256),
    confirm: z.string(),
    guardianName: z.string().trim().max(80),
    guardianRelationship: z.string().trim().max(40),
    guardianPhone: z.string().trim().max(20),
    guardianEmail: z.string().trim().toLowerCase().max(120),
    guardianConsent: z.string(),
    termsConsent: z.literal("yes", { message: "Please tick this box to continue" }),
  })
  .superRefine((d, ctx) => {
    const issue = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    if (d.password !== d.confirm) issue("confirm", "The two passwords don't match");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.dateOfBirth)) return;
    const age = ageOn(d.dateOfBirth);
    if (d.role === "teen" && (age < TEEN_AGES.min || age > TEEN_AGES.max)) issue("dateOfBirth", `Teen accounts are for ages ${TEEN_AGES.min} to ${TEEN_AGES.max}`);
    if (d.role === "mentor" && age < 21) issue("dateOfBirth", "Mentors need to be at least 21");
    if (d.role === "mentor" && d.schoolOrWork.length < 2) issue("schoolOrWork", "Please tell us your work or area of expertise");
    if (d.role === "teen" && age < CONSENT_AGE) {
      if (d.guardianName.length < 2) issue("guardianName", "Please enter your parent or guardian's name");
      if (!d.guardianRelationship) issue("guardianRelationship", "Please choose an option");
      if (!phone.safeParse(d.guardianPhone).success) issue("guardianPhone", "Please enter a valid phone number");
      if (d.guardianEmail && !email.safeParse(d.guardianEmail).success) issue("guardianEmail", "Please enter a valid email address");
      if (d.guardianConsent !== "yes") issue("guardianConsent", "Your parent or guardian needs to agree before you can join");
    }
  });

const fields = Object.keys(registerSchema.shape);

function errorsOf(issues: { path: PropertyKey[]; message: string }[]) {
  const errors: Record<string, string> = {};
  for (const i of issues) errors[String(i.path[0])] ??= i.message;
  return errors;
}

export async function registerMember(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = Object.fromEntries(fields.map((k) => [k, String(formData.get(k) ?? "")]));
  if (String(formData.get("website") ?? "").trim()) return { ok: false, message: "Please try again." };
  const parsed = registerSchema.safeParse(values);
  const safeValues = { ...values, password: "", confirm: "" };
  if (!parsed.success) return { ok: false, errors: errorsOf(parsed.error.issues), values: safeValues, message: "Please check the highlighted fields." };
  const d = parsed.data;
  if (await emailTaken(d.email)) return { ok: false, values: safeValues, errors: { email: "This email already has an account. Sign in instead." }, message: "Please check the highlighted fields." };
  const needsGuardian = d.role === "teen" && ageOn(d.dateOfBirth) < CONSENT_AGE;
  let id: string | null;
  try {
    id = await createMember({
      role: d.role, fullName: d.fullName, email: d.email, phone: d.phone, password: d.password,
      dateOfBirth: d.dateOfBirth, city: d.city, schoolOrWork: d.schoolOrWork,
      guardian: needsGuardian ? { name: d.guardianName, relationship: d.guardianRelationship, phone: d.guardianPhone, email: d.guardianEmail, consent: true } : undefined,
    });
  } catch (e) {
    console.error("register failed", e);
    return { ok: false, values: safeValues, message: "Sorry, something went wrong. Please try again, or message us on WhatsApp." };
  }
  if (!id) return { ok: false, values: safeValues, errors: { email: "This email already has an account. Sign in instead." }, message: "Please check the highlighted fields." };
  redirect("/account?welcome=1");
}

export async function signInMember(_prev: FormState, formData: FormData): Promise<FormState> {
  const e = String(formData.get("email") ?? "").trim().toLowerCase();
  const p = String(formData.get("password") ?? "");
  if (!e || !p) return { ok: false, values: { email: e }, message: "Please enter your email and password." };
  if (!(await signIn(e, p))) return { ok: false, values: { email: e }, message: "That email and password don't match an active account." };
  redirect("/account");
}

export async function signOutMember() {
  await endMemberSession();
  redirect("/account/sign-in");
}

type EventRow = { id: string; name: string; date?: string; venue?: string; status?: string };

export async function joinEvent(formData: FormData) {
  const me = await currentMember();
  if (!me) redirect("/account/sign-in");
  const eventId = String(formData.get("event") ?? "");
  const ev = ((await records("events")) as EventRow[]).find((x) => x.id === eventId && (!x.status || x.status === "Published"));
  if (!ev) redirect("/account");
  const sql = db();
  const starts = /^\d{4}-\d{2}-\d{2}$/.test(ev.date ?? "") ? ev.date : null;
  const run = await sql`insert into programme_runs (event_key, title, starts_on, venue) values (${ev.id}, ${ev.name}, ${starts}, ${ev.venue ?? null})
    on conflict (event_key) do update set title = excluded.title, starts_on = excluded.starts_on, venue = excluded.venue, updated_at = now()
    returning id`;
  const role = me.roles.some((r) => r.role === "mentor") ? "mentor" : "participant";
  await sql`insert into enrolments (run_id, person_id, role) values (${run[0].id}, ${me.id}, ${role})
    on conflict (run_id, person_id) do update set status = 'registered' where enrolments.status = 'cancelled'`;
  redirect("/account?joined=1");
}

export async function leaveEvent(formData: FormData) {
  const me = await currentMember();
  if (!me) redirect("/account/sign-in");
  await db()`update enrolments set status = 'cancelled' where id = ${String(formData.get("enrolment") ?? "")} and person_id = ${me.id} and status = 'registered'`;
  redirect("/account");
}
