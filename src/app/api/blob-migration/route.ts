import { timingSafeEqual } from "node:crypto";
import { del, get, list } from "@vercel/blob";
import { neon } from "@neondatabase/serverless";
import { readJSON, writeJSON } from "@/lib/store";

// One-off move of the old Vercel Blob data into Neon. Protected by MIGRATION_KEY.
// ?step=copy   copies every JSON file from Blob into Neon (safe to re-run)
// ?step=check  compares Blob and Neon, file by file
// ?step=purge&confirm=yes  deletes from Blob only the files that are safely in Neon
export const maxDuration = 300;

function allowed(key: string | null) {
  const want = process.env.MIGRATION_KEY;
  if (!want || !key || key.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(key), Buffer.from(want));
}

async function allBlobs() {
  const out: { pathname: string; url: string; size: number }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ cursor, limit: 1000 });
    out.push(...page.blobs.map((b) => ({ pathname: b.pathname, url: b.url, size: b.size })));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return out;
}

async function readBlob(pathname: string) {
  const res = await get(pathname, { access: "private", useCache: false });
  if (!res || res.statusCode !== 200 || !res.stream) return undefined;
  return JSON.parse(await new Response(res.stream).text()) as unknown;
}

async function inBatches<T, R>(items: T[], size: number, fn: (x: T) => Promise<R>) {
  const out: R[] = [];
  for (let i = 0; i < items.length; i += size) out.push(...(await Promise.all(items.slice(i, i + size).map(fn))));
  return out;
}

const same = (a: unknown, b: unknown) => JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b));
function sortKeys(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys((v as Record<string, unknown>)[k])]));
  return v;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  if (!allowed(params.get("key"))) return new Response("Not found", { status: 404 });
  const step = params.get("step");
  const blobs = await allBlobs();
  const json = blobs.filter((b) => b.pathname.endsWith(".json"));
  const other = blobs.filter((b) => !b.pathname.endsWith(".json")).map((b) => b.pathname);
  const group = (p: string) => p.split("/").slice(0, p.startsWith("desk/") || p.startsWith("submissions/") ? 2 : 1).join("/");

  if (step === "copy") {
    const results = await inBatches(json, 10, async (b) => {
      const data = await readBlob(b.pathname);
      if (data === undefined) return { path: b.pathname, ok: false };
      await writeJSON(b.pathname, data);
      return { path: b.pathname, ok: true };
    });
    const counts: Record<string, number> = {};
    for (const r of results) if (r.ok) counts[group(r.path)] = (counts[group(r.path)] ?? 0) + 1;
    return Response.json({ blobFiles: blobs.length, copied: results.filter((r) => r.ok).length, failed: results.filter((r) => !r.ok).map((r) => r.path), notJson: other, counts });
  }

  if (step === "check" || step === "purge") {
    const checks = await inBatches(json, 10, async (b) => {
      const [fromBlob, fromDb] = await Promise.all([readBlob(b.pathname), readJSON(b.pathname)]);
      return { ...b, ok: fromBlob !== undefined && fromDb !== null && same(fromBlob, fromDb) };
    });
    const missing = checks.filter((c) => !c.ok).map((c) => c.pathname);
    const sql = neon(process.env.DATABASE_URL!);
    const rows = await sql`select collection, count(*)::int as n from site_records group by collection order by collection`;
    if (step === "check") return Response.json({ blobFiles: blobs.length, matching: checks.length - missing.length, missing, notJson: other, neon: rows });
    if (params.get("confirm") !== "yes") return Response.json({ error: "Add confirm=yes to delete." }, { status: 400 });
    const safe = checks.filter((c) => c.ok);
    for (let i = 0; i < safe.length; i += 500) await del(safe.slice(i, i + 500).map((c) => c.url));
    return Response.json({ deleted: safe.length, bytesFreed: safe.reduce((n, c) => n + c.size, 0), keptBecauseNotInNeon: missing, notJson: other });
  }

  return Response.json({ blobFiles: blobs.length, json: json.length, notJson: other, bytes: blobs.reduce((n, b) => n + b.size, 0) });
}
