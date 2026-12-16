"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { staffLogin, checkPassword, endSession, requireAdmin, startSession } from "@/lib/auth";
import { readJSON, removeJSON, writeJSON } from "@/lib/store";
import { statuses, type FormState, type Submission } from "@/lib/forms";
import { SETTINGS_PATH, defaultSettings, type Settings } from "@/lib/settings";
import { refresh } from "next/cache";

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = String(formData.get("password") ?? "");
  const email=String(formData.get("email")||"").trim();
  if(email ? !(await staffLogin(email,password)) : !checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 900));
    return { ok: false, message: "That password isn't right." };
  }
  if(!email) await startSession();
  redirect(formData.get("demo")==="1"?"/admin?demo=1":"/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

function validPath(p: string) {
  return /^submissions\/[a-z]+\/[\w-]+\.json$/.test(p);
}

export async function updateSubmission(formData: FormData) {
  await requireAdmin();
  const path = String(formData.get("path") ?? "");
  if (!validPath(path)) throw new Error("Invalid record");
  const item = await readJSON<Submission>(path);
  if (!item) return;
  const status = String(formData.get("status") ?? item.status);
  item.status = (statuses as readonly string[]).includes(status) ? (status as Submission["status"]) : item.status;
  item.notes = String(formData.get("notes") ?? "").slice(0, 2000);
  await writeJSON(path, item);
  refresh();
}

export async function deleteSubmission(formData: FormData) {
  await requireAdmin();
  const path = String(formData.get("path") ?? "");
  if (!validPath(path) || formData.get("confirm") !== "yes") return;
  await removeJSON(path);
  refresh();
}

export async function saveSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const current = { ...defaultSettings, ...((await readJSON<Partial<Settings>>(SETTINGS_PATH)) ?? {}) };
  const s = (k: string, max = 300) => String(formData.get(k) ?? "").trim().slice(0, max);

  const next: Settings = {
    announcement: { text: s("annText", 140) || current.announcement.text, linkText: s("annLinkText", 40), href: s("annHref", 200) || "/" },
    event: { name: s("eventName", 80) || current.event.name, date: s("eventDate", 80), venue: s("eventVenue", 120) },
    impact: [0, 1, 2, 3].map((i) => ({
      value: Math.max(0, Math.min(1_000_000, Number(s(`impactValue${i}`, 10)) || 0)),
      suffix: s(`impactSuffix${i}`, 3),
      label: s(`impactLabel${i}`, 60),
    })),
    impactIsSample: formData.get("impactIsSample") === "yes",
    teenTestimonials: [0, 1, 2].map((i) => ({ quote: s(`teenQuote${i}`, 400), who: s(`teenWho${i}`, 60), context: s(`teenContext${i}`, 60), sample: formData.get(`teenSample${i}`) === "yes" })).filter((t) => t.quote),
    supporterTestimonials: [0, 1].map((i) => ({ quote: s(`supQuote${i}`, 400), who: s(`supWho${i}`, 60), sample: formData.get(`supSample${i}`) === "yes" })).filter((t) => t.quote),
  };
  if (next.announcement.href && !/^(\/|https:\/\/)/.test(next.announcement.href)) next.announcement.href = "/";
  await writeJSON(SETTINGS_PATH, next);
  updateTag("settings");
  return { ok: true, message: "Saved! The website has been updated." };
}

