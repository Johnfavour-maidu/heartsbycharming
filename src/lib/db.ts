import "server-only";
import { neon } from "@neondatabase/serverless";

// The site's Postgres database: the heartsbycharming project in the organisation's own Neon account
// (HBC_DATABASE_URL), falling back to the database Vercel created (DATABASE_URL).
const url = process.env.HBC_DATABASE_URL || process.env.DATABASE_URL;
export const sql = url ? neon(url) : null;

export function db() {
  if (!sql) throw new Error("No database is configured");
  return sql;
}
