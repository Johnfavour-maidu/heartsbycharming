import { isAdmin } from "@/lib/auth";
import { listDonations, listSubmissions, listSubscribers, toCSV } from "@/lib/data";
import { fieldLabels, formMeta, type FormType } from "@/lib/forms";
import { listMembers, listSignups } from "@/lib/registry";

export async function GET(request: Request) {
  if (!(await isAdmin())) return new Response("Not authorised", { status: 401 });
  const type = new URL(request.url).searchParams.get("type") ?? "";
  let rows: Record<string, unknown>[] = [];
  if (type === "newsletter") rows = (await listSubscribers()).map((s) => ({ Email: s.email, "Subscribed on": s.createdAt, Source: s.source }));
  else if (type === "donations") rows = (await listDonations()).map((d) => ({ Date: d.createdAt, Name: d.name, Email: d.email, "Amount (NGN)": d.amount, Status: d.status, Reference: d.reference, Message: d.message }));
  else if (type === "members" || type === "signups") rows = (await (type === "members" ? listMembers() : listSignups())).map((r) => ({ Date: r.date, Status: r.status, ...Object.fromEntries(r.info) }));
  else if (type in formMeta) {
    rows = (await listSubmissions(type as FormType, 5000)).map(({ item }) => ({
      Submitted: item.createdAt,
      Status: item.status,
      Notes: item.notes ?? "",
      ...Object.fromEntries(Object.entries(item.data).map(([k, v]) => [fieldLabels[k] ?? k, v])),
    }));
  } else return new Response("Unknown export", { status: 400 });
  const date = new Date().toISOString().slice(0, 10);
  return new Response("﻿" + toCSV(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="hbc-${type}-${date}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
