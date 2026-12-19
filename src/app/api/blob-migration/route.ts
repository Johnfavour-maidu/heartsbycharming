import { timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { readJSON, readPrefix, removeJSON, writeJSON } from "@/lib/store";

// Temporary check that the site can write, read and delete in Neon. Protected by MIGRATION_KEY.
function allowed(key: string | null) {
  const want = process.env.MIGRATION_KEY;
  if (!want || !key || key.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(key), Buffer.from(want));
}

export async function GET(request: Request) {
  if (!allowed(new URL(request.url).searchParams.get("key"))) return new Response("Not found", { status: 404 });
  const path = `selftest/${Date.now()}.json`;
  await writeJSON(path, { ok: true, at: new Date().toISOString() });
  const read = await readJSON<{ ok: boolean }>(path);
  const listed = (await readPrefix("selftest/")).some((x) => x.path === path);
  await removeJSON(path);
  const gone = (await readJSON(path)) === null;
  const sql = neon(process.env.DATABASE_URL!);
  const rows = await sql`select collection, count(*)::int as n from site_records group by collection order by collection`;
  return Response.json({ write: true, read: read?.ok === true, listed, deleted: gone, records: rows });
}
