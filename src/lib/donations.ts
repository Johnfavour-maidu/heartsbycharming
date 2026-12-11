import "server-only";
import { readJSON, writeJSON } from "@/lib/store";
import { verify } from "@/lib/paystack";
import type { Donation } from "@/lib/data";

export async function confirmDonation(reference: string) {
  if (!/^HBC-[A-Z0-9-]+$/.test(reference)) return null;
  const path = `donations/${reference}.json`;
  const record = await readJSON<Donation>(path);
  if (!record) return null;
  if (record.status === "success") return record;
  const tx = await verify(reference);
  record.status = tx.status;
  if (tx.status === "success") {
    record.amount = tx.amount / 100;
    record.paidAt = tx.paid_at ?? new Date().toISOString();
  }
  await writeJSON(path, record);
  return record;
}
