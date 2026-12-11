import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { del, get, list, put } from "@vercel/blob";

// Private storage. Uses the private Vercel Blob store when BLOB_READ_WRITE_TOKEN is set
// (always on Vercel), otherwise a local .data folder for development and testing.

const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
const LOCAL = path.join(process.cwd(), ".data");

export async function writeJSON(pathname: string, value: unknown) {
  const body = JSON.stringify(value, null, 2);
  if (useBlob) {
    await put(pathname, body, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
    });
    return;
  }
  const file = path.join(LOCAL, pathname);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, body);
}

export async function readJSON<T>(pathname: string): Promise<T | null> {
  if (useBlob) {
    const res = await get(pathname, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) return null;
    return JSON.parse(await new Response(res.stream).text()) as T;
  }
  try {
    return JSON.parse(await fs.readFile(path.join(LOCAL, pathname), "utf8")) as T;
  } catch {
    return null;
  }
}

export async function listPaths(prefix: string, limit = 500): Promise<string[]> {
  if (useBlob) {
    const out: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      out.push(...page.blobs.map((b) => b.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor && out.length < limit);
    return out.slice(0, limit);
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

export async function removeJSON(pathname: string) {
  if (useBlob) {
    await del(pathname);
    return;
  }
  await fs.rm(path.join(LOCAL, pathname), { force: true });
}
