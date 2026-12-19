import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

// Site data storage. Uses the Neon Postgres database when DATABASE_URL is set
// (always on Vercel), otherwise a local .data folder for development and testing.
// Every record is a JSON document addressed by a path such as "submissions/join/<id>.json".

const url = process.env.DATABASE_URL;
const sql = url ? neon(url) : null;
const LOCAL = path.join(process.cwd(), ".data");

let ready: Promise<void> | null = null;
function db() {
  if (!sql) throw new Error("DATABASE_URL is not set");
  ready ??= (async () => {
    await sql`create table if not exists site_records (
      path text primary key,
      collection text not null,
      data jsonb not null,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    )`;
    await sql`create index if not exists site_records_path_prefix on site_records (path text_pattern_ops)`;
    await sql`create index if not exists site_records_collection on site_records (collection)`;
  })().catch((e) => {
    ready = null;
    throw e;
  });
  return ready.then(() => sql);
}

// "submissions/join/x.json" -> "submissions/join"; "settings/site.json" -> "settings"
function collectionOf(pathname: string) {
  const parts = pathname.split("/");
  return parts.slice(0, Math.max(1, Math.min(2, parts.length - 1))).join("/");
}

const likePrefix = (prefix: string) => prefix.replace(/[\\%_]/g, (c) => "\\" + c) + "%";

export async function writeJSON(pathname: string, value: unknown) {
  if (sql) {
    const q = await db();
    await q`insert into site_records (path, collection, data) values (${pathname}, ${collectionOf(pathname)}, ${JSON.stringify(value)}::jsonb)
      on conflict (path) do update set data = excluded.data, updated_at = now()`;
    return;
  }
  const file = path.join(LOCAL, pathname);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2));
}

export async function readJSON<T>(pathname: string): Promise<T | null> {
  if (sql) {
    const q = await db();
    const rows = await q`select data from site_records where path = ${pathname}`;
    return rows.length ? (rows[0].data as T) : null;
  }
  try {
    return JSON.parse(await fs.readFile(path.join(LOCAL, pathname), "utf8")) as T;
  } catch {
    return null;
  }
}

export async function listPaths(prefix: string, limit = 500): Promise<string[]> {
  if (sql) {
    const q = await db();
    const rows = await q`select path from site_records where path like ${likePrefix(prefix)} order by path limit ${limit}`;
    return rows.map((r) => r.path as string);
  }
  const dir = path.join(LOCAL, prefix);
  const walk = async (d: string): Promise<string[]> => {
    try {
      const entries = await fs.readdir(d, { withFileTypes: true });
      const nested = await Promise.all(
        entries.map((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])),
      );
      return nested.flat();
    } catch {
      return [];
    }
  };
  return (await walk(dir)).map((f) => path.relative(LOCAL, f).split(path.sep).join("/")).slice(0, limit);
}

// Reads every record under a prefix in one query.
export async function readPrefix<T>(prefix: string, limit = 10000): Promise<{ path: string; item: T }[]> {
  if (sql) {
    const q = await db();
    const rows = await q`select path, data from site_records where path like ${likePrefix(prefix)} order by path limit ${limit}`;
    return rows.map((r) => ({ path: r.path as string, item: r.data as T }));
  }
  const paths = await listPaths(prefix, limit);
  const out: { path: string; item: T }[] = [];
  for (const p of paths) {
    const item = await readJSON<T>(p);
    if (item !== null) out.push({ path: p, item });
  }
  return out;
}

export async function removeJSON(pathname: string) {
  if (sql) {
    const q = await db();
    await q`delete from site_records where path = ${pathname}`;
    return;
  }
  await fs.rm(path.join(LOCAL, pathname), { force: true });
}
