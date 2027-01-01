import "server-only";
import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

// Sign-in for teens and mentors (the "My account" area). Separate from staff/admin sign-in.

const derive = promisify(scrypt);
const COOKIE = "hbc_member";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

// A parent or guardian must agree for anyone younger than this.
export const CONSENT_AGE = 18;
export const TEEN_AGES = { min: 13, max: 18 };

export type MemberRole = "teen" | "mentor";
export type Member = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  date_of_birth: string | null;
  city: string | null;
  school_or_work: string | null;
  created_at: string;
  roles: { role: string; status: string }[];
};

function secret() {
  return createHmac("sha256", "hbc-member-v1").update(process.env.ADMIN_PASSWORD || process.env.MIGRATION_KEY || "dev-only").digest();
}
const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("base64url");
function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  const hash = (await derive(password, salt, 64)) as Buffer;
  return { salt, hash: hash.toString("hex") };
}

export function ageOn(dateOfBirth: string, today = new Date()) {
  const d = new Date(dateOfBirth + "T00:00:00Z");
  let age = today.getUTCFullYear() - d.getUTCFullYear();
  const m = today.getUTCMonth() - d.getUTCMonth();
  if (m < 0 || (m === 0 && today.getUTCDate() < d.getUTCDate())) age--;
  return age;
}

async function setSession(id: string, version: string) {
  const token = [Math.floor(Date.now() / 1000) + MAX_AGE, id, version].join(".");
  (await cookies()).set(COOKIE, token + "." + sign(token), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endMemberSession() {
  (await cookies()).delete(COOKIE);
}

export async function emailTaken(email: string) {
  const rows = await db()`select 1 from people where lower(email) = lower(${email}) and password_hash is not null`;
  return rows.length > 0;
}

export async function createMember(input: {
  role: MemberRole;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  dateOfBirth: string;
  city: string;
  schoolOrWork: string;
  guardian?: { name: string; relationship: string; phone: string; email: string; consent: boolean };
}) {
  const sql = db();
  const { salt, hash } = await hashPassword(input.password);
  // People may already exist from a form on the website (for example a mentor application): claim that record.
  const rows = await sql`
    insert into people (full_name, email, phone, date_of_birth, city, school_or_work, password_salt, password_hash)
    values (${input.fullName}, ${input.email}, ${input.phone || null}, ${input.dateOfBirth || null}, ${input.city}, ${input.schoolOrWork || null}, ${salt}, ${hash})
    on conflict ((lower(email))) do update set
      full_name = excluded.full_name, phone = coalesce(excluded.phone, people.phone), date_of_birth = coalesce(excluded.date_of_birth, people.date_of_birth),
      city = excluded.city, school_or_work = coalesce(excluded.school_or_work, people.school_or_work),
      password_salt = excluded.password_salt, password_hash = excluded.password_hash, session_version = gen_random_uuid(), updated_at = now()
      where people.password_hash is null
    returning id, session_version`;
  if (!rows.length) return null; // an account with this email already exists
  const { id, session_version } = rows[0] as { id: string; session_version: string };
  await sql`insert into roles (person_id, role, status, source) values (${id}, ${input.role}, 'applied', 'account sign-up')
    on conflict (person_id, role) do nothing`;
  if (input.guardian) {
    const g = input.guardian;
    await sql`insert into guardians (teen_id, full_name, relationship, phone, email, consent_given, consent_at)
      values (${id}, ${g.name}, ${g.relationship}, ${g.phone}, ${g.email || null}, ${g.consent}, ${g.consent ? new Date().toISOString() : null})
      on conflict (teen_id) do update set full_name = excluded.full_name, relationship = excluded.relationship, phone = excluded.phone,
        email = excluded.email, consent_given = excluded.consent_given, consent_at = excluded.consent_at`;
  }
  await sql`insert into audit_log (actor, action, record) values (${input.email}, 'account created', ${"people/" + id})`;
  await setSession(id, session_version);
  return id;
}

export async function signIn(email: string, password: string) {
  if (password.length > 256) return false;
  const rows = await db()`select id, password_salt, password_hash, session_version from people where lower(email) = lower(${email}) and password_hash is not null`;
  const row = rows[0] as { id: string; password_salt: string; password_hash: string; session_version: string } | undefined;
  const { hash } = await hashPassword(password, row?.password_salt ?? "0000");
  if (!row || !same(hash, row.password_hash)) return false;
  const active = await db()`select 1 from roles where person_id = ${row.id} and status <> 'inactive'`;
  if (!active.length) return false;
  await db()`update people set last_login_at = now() where id = ${row.id}`;
  await setSession(row.id, row.session_version);
  return true;
}

export async function currentMember(): Promise<Member | null> {
  const raw = (await cookies()).get(COOKIE)?.value || "";
  const parts = raw.split(".");
  const sig = parts.pop();
  if (!sig || parts.length !== 3 || !same(sig, sign(parts.join("."))) || !(Number(parts[0]) > Date.now() / 1000)) return null;
  const rows = await db()`select id, full_name, email, phone, to_char(date_of_birth, 'YYYY-MM-DD') as date_of_birth, city, school_or_work, created_at, session_version
    from people where id = ${parts[1]}`;
  const p = rows[0] as (Member & { session_version: string }) | undefined;
  if (!p || p.session_version !== parts[2]) return null;
  const roles = (await db()`select role, status from roles where person_id = ${p.id} order by created_at`) as { role: string; status: string }[];
  if (!roles.some((r) => r.status !== "inactive")) return null;
  return { ...p, roles };
}
