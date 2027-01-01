"use server";

import { createHash, randomUUID } from "node:crypto";
import { schemas, formMeta, fieldLabels, type FormState, type FormType, type Submission } from "@/lib/forms";
import { readJSON, writeJSON } from "@/lib/store";
import { notify } from "@/lib/notify";
import { linkSubmission } from "@/lib/registry";

const MIN_FILL_MS = 2500;

function isBot(formData: FormData) {
  if ((formData.get("website") as string | null)?.trim()) return true; // honeypot
  const t = Number(formData.get("_t"));
  return !t || Date.now() - t < MIN_FILL_MS;
}

function toObject(type: FormType, formData: FormData) {
  const shape = schemas[type].shape as Record<string, { def?: { type?: string } }>;
  const obj: Record<string, unknown> = {};
  for (const key of Object.keys(shape)) {
    const isArray = shape[key]?.def?.type === "array";
    obj[key] = isArray ? formData.getAll(key).map(String) : String(formData.get(key) ?? "");
  }
  return obj;
}

export async function submitForm(type: FormType, _prev: FormState, formData: FormData): Promise<FormState> {
  const values = toObject(type, formData);
  if (isBot(formData)) {
    // Pretend success so bots learn nothing.
    return { ok: true, message: "Thank you! We'll be in touch soon." };
  }
  const parsed = schemas[type].safeParse(values);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0]);
      if (!errors[k]) errors[k] = issue.message;
    }
    return { ok: false, errors, values, message: "Please check the highlighted fields." };
  }

  const createdAt = new Date().toISOString();
  const record: Submission = { id: randomUUID(), type, createdAt, status: "new", data: parsed.data };
  try {
    await writeJSON(`submissions/${type}/${createdAt.replace(/[:.]/g, "-")}_${record.id}.json`, record);
  } catch (e) {
    console.error("save failed", e);
    return { ok: false, values, message: "Sorry — something went wrong saving your form. Please try again, or message us on WhatsApp." };
  }
  try {
    await linkSubmission(type, parsed.data as Record<string, unknown>, record.id);
  } catch (e) {
    console.error("registry link failed", e); // the form entry itself is already saved
  }

  await notify(
    formMeta[type].notifySubject(parsed.data),
    Object.entries(parsed.data).map(([k, v]) => [fieldLabels[k] ?? k, Array.isArray(v) ? v.join(", ") : String(v)]),
  );

  const messages: Record<FormType, string> = {
    mentorship: "Thank you! Your request has been received. Our team will contact your parent or guardian to arrange your session.",
    volunteer: "Thank you for offering to volunteer! We'll be in touch soon.",
    partner: "Thank you! Our partnerships lead will contact you shortly.",
    mentor: "Thank you for applying to mentor! We'll review your application and get back to you.",
    join: "Welcome! Your registration has been received. We'll reach out to you and your parent or guardian soon.",
    story: "Thank you for sharing your story! Our team will read it and may reach out before it appears on our website.",
    contact: "Thank you for your message! We'll get back to you soon.",
  };
  return { ok: true, message: messages[type] };
}

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (isBot(formData)) return { ok: true, message: "You're subscribed — thank you!" };
  const ok = schemas.contact.shape.email.safeParse(email);
  if (!ok.success) return { ok: false, errors: { email: "Please enter a valid email address" }, values: { email } };
  const key = `newsletter/${createHash("sha256").update(email).digest("hex").slice(0, 32)}.json`;
  try {
    const existing = await readJSON<{ email: string }>(key);
    if (!existing) await writeJSON(key, { email, createdAt: new Date().toISOString(), source: String(formData.get("source") ?? "footer") });
  } catch (e) {
    console.error("subscribe failed", e);
    return { ok: false, values: { email }, message: "Sorry — please try again in a moment." };
  }
  return { ok: true, message: "You're subscribed — thank you! Look out for our next update." };
}
