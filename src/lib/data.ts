import "server-only";
import { listPaths, readJSON } from "@/lib/store";
import type { FormType, Submission } from "@/lib/forms";

export async function listSubmissions(type: FormType, limit = 10000) {
  const paths = (await listPaths(`submissions/${type}/`, limit)).sort().reverse();
  const items = await readBatch(paths,async (p) => ({ path: p, item: await readJSON<Submission>(p) }));
  return items.filter((x): x is { path: string; item: Submission } => !!x.item);
}

export async function countSubmissions(type: FormType) {
  const all = await listSubmissions(type);
  return { total: all.length, new: all.filter((x) => x.item.status === "new").length };
}

export type Subscriber = { email: string; createdAt: string; source?: string };
export async function listSubscribers() {
  const paths = await listPaths("newsletter/", 10000);
  const items = await readBatch(paths,(p) => readJSON<Subscriber>(p));
  return items.filter((x): x is Subscriber => !!x).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export type Donation = { reference: string; email: string; name?: string; amount: number; currency: string; status: string; createdAt: string; paidAt?: string; message?: string };
export async function listDonations() {
  const paths = await listPaths("donations/", 10000);
  const items = await readBatch(paths,(p) => readJSON<Donation>(p));
  return items.filter((x): x is Donation => !!x).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function toCSV(rows: Record<string, unknown>[]) {
  const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const cell = (v: unknown) => {
    const s = Array.isArray(v) ? v.join("; ") : v == null ? "" : String(v);
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s; // guard against spreadsheet formula injection
    return `"${safe.replace(/"/g, '""')}"`;
  };
  return [cols.map(cell).join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n");
}

async function readBatch<T>(paths:string[],read:(p:string)=>Promise<T>){
 const result:T[]=[];
 for(let i=0;i<paths.length;i+=24)result.push(...await Promise.all(paths.slice(i,i+24).map(read)));
 return result;
}
