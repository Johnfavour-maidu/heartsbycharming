"use server";

import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { FormState } from "@/lib/forms";
import { initialize, paystackEnabled } from "@/lib/paystack";
import { writeJSON } from "@/lib/store";
import { recordPayment } from "@/lib/registry";
import type { Donation } from "@/lib/data";

const schema = z.object({
  amount: z.coerce.number({ message: "Please enter an amount" }).int("Please enter a whole number").min(500, "The minimum gift is ₦500").max(10_000_000, "Please contact us for gifts this large"),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address"),
  name: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().max(300).optional().default(""),
});

export async function startDonation(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!paystackEnabled()) return { ok: false, message: "Online giving isn't switched on yet." };
  const custom = String(formData.get("customAmount") ?? "").replace(/[,\s₦]/g, "");
  const values = {
    amount: custom || String(formData.get("amount") ?? ""),
    email: String(formData.get("email") ?? ""),
    name: String(formData.get("name") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) errors[i.path[0] === "amount" ? "amount" : String(i.path[0])] ??= i.message;
    return { ok: false, errors, values, message: "Please check the highlighted fields." };
  }
  const reference = `HBC-${Date.now().toString(36).toUpperCase()}-${randomBytes(3).toString("hex").toUpperCase()}`;
  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "https"}://${h.get("x-forwarded-host") ?? h.get("host")}`;
  const record: Donation = { reference, email: parsed.data.email, name: parsed.data.name, amount: parsed.data.amount, currency: "NGN", status: "pending", createdAt: new Date().toISOString(), message: parsed.data.message };
  let url: string;
  try {
    await writeJSON(`donations/${reference}.json`, record);
    await recordPayment({ reference, email: record.email, amountNaira: record.amount, status: "pending" }).catch((e) => console.error("payment record failed", e));
    const init = await initialize({
      email: record.email,
      amountNaira: record.amount,
      reference,
      callbackUrl: `${origin}/donate/thank-you`,
      metadata: { donor_name: record.name, message: record.message, custom_fields: [{ display_name: "Donor name", variable_name: "donor_name", value: record.name || "Anonymous" }] },
    });
    url = init.authorization_url;
  } catch (e) {
    console.error("donation init failed", e);
    return { ok: false, values, message: "We couldn't start the payment just now. Please try again in a moment." };
  }
  redirect(url);
}
