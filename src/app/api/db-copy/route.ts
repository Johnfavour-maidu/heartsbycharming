import { timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";

// Temporary: copies every site record from the database Vercel created (DATABASE_URL)
// into the organisation's own Neon project (HBC_DATABASE_URL). Safe to re-run: newer rows win.
// Protected by MIGRATION_KEY. Remove once the move is live.
export const maxDuration = 300;

function allowed(key: string | null) {
  const want = process.env.MIGRATION_KEY;
  if (!want || !key || key.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(key), Buffer.from(want));
}

export async function GET(request: Request) {
  if (!allowed(new URL(request.url).searchParams.get("key"))) return new Response("Not found", { status: 404 });
  const from = process.env.DATABASE_URL, to = process.env.HBC_DATABASE_URL;
  if (!from || !to || from === to) return Response.json({ error: "Both databases must be set and different." }, { status: 400 });
  const src = neon(from), dst = neon(to);
  const exists = await src`select to_regclass('public.site_records') as t`;
  if (!exists[0].t) return Response.json({ copied: 0, note: "The old database has no site records." });
  const rows = await src`select path, collection, data, created_at, updated_at from site_records order by path`;
  for (const r of rows) {
    await dst`insert into site_records (path, collection, data, created_at, updated_at)
      values (${r.path}, ${r.collection}, ${JSON.stringify(r.data)}::jsonb, ${r.created_at}, ${r.updated_at})
      on conflict (path) do update set data = excluded.data, collection = excluded.collection, updated_at = excluded.updated_at
      where site_records.updated_at < excluded.updated_at`;
  }
  const count = (q: typeof src) => q`select collection, count(*)::int as n from site_records group by collection order by collection`;
  const [before, after] = await Promise.all([count(src), count(dst)]);
  return Response.json({ copied: rows.length, oldDatabase: before, newDatabase: after });
}
