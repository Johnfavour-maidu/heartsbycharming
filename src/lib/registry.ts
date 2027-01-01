import "server-only";
import { sql } from "@/lib/db";

// Adds the people behind website forms to the registration tables, so everyone has one record
// with one or more roles. Teen registrations without an email stay as form entries only.

type Data = Record<string, unknown>;
const s = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);

async function person(fullName: string, email: string, phone: string | null, city: string | null) {
  const rows = await sql!`insert into people (full_name, email, phone, city) values (${fullName}, ${email}, ${phone}, ${city})
    on conflict ((lower(email))) do update set phone = coalesce(people.phone, excluded.phone), city = coalesce(people.city, excluded.city), updated_at = now()
    returning id`;
  return rows[0].id as string;
}

async function role(personId: string, role: string, source: string) {
  await sql!`insert into roles (person_id, role, status, source) values (${personId}, ${role}, 'applied', ${source})
    on conflict (person_id, role) do nothing`;
}

export async function linkSubmission(type: string, d: Data, submissionId: string) {
  if (!sql) return;
  const source = `${type} form · ${submissionId}`;
  if (type === "mentor" || type === "volunteer") {
    const email = s(d.email);
    if (!email) return;
    await role(await person(String(d.fullName), email, s(d.phone), s(d.location)), type, source);
  }
  if (type === "partner") {
    const email = s(d.email);
    if (!email) return;
    const id = await person(String(d.contactName), email, s(d.phone), null);
    await role(id, "partner", source);
    await sql`insert into organisations (name, type, contact_person_id, email, phone, notes)
      select ${String(d.organisation)}, ${s(d.orgType)}, ${id}, ${email}, ${s(d.phone)}, ${s(d.message)}
      where not exists (select 1 from organisations where lower(name) = lower(${String(d.organisation)}))`;
  }
}

// Keeps the payments table in step with each online donation.
export async function recordPayment(p: { reference: string; email: string; amountNaira: number; status: string; paidAt?: string | null; purpose?: "donation" | "event_fee" | "other" }) {
  if (!sql) return;
  const kobo = Math.round(p.amountNaira * 100);
  await sql`insert into payments (person_id, email, amount_kobo, purpose, reference, status, paid_at)
    values ((select id from people where lower(email) = lower(${p.email})), ${p.email}, ${kobo}, ${p.purpose ?? "donation"}, ${p.reference}, ${p.status}, ${p.paidAt ?? null})
    on conflict (reference) do update set status = excluded.status, amount_kobo = excluded.amount_kobo, paid_at = excluded.paid_at`;
}

// ---- Admin dashboard: member accounts and event sign-ups ----

export const memberStatuses = ["applied", "approved", "active", "inactive"];
export const signupStatuses = ["registered", "confirmed", "attended", "cancelled"];
const roleLabel: Record<string, string> = { teen: "Teen", mentor: "Mentor", facilitator: "Facilitator", volunteer: "Volunteer", partner: "Partner" };

export async function listMembers() {
  if (!sql) return [];
  const rows = await sql`select r.id as role_id, r.role, r.status, r.source, to_char(r.created_at, 'YYYY-MM-DD') as joined,
      p.full_name, p.email, p.phone, p.city, p.school_or_work, to_char(p.date_of_birth, 'YYYY-MM-DD') as dob,
      (p.password_hash is not null) as has_login, to_char(p.last_login_at, 'YYYY-MM-DD') as last_login,
      g.full_name as g_name, g.relationship as g_rel, g.phone as g_phone, g.email as g_email, g.consent_given, to_char(g.consent_at, 'YYYY-MM-DD') as consent_on
    from roles r join people p on p.id = r.person_id left join guardians g on g.teen_id = p.id
    order by r.created_at desc`;
  return rows.map((r) => ({
    id: r.role_id as string, name: `${r.full_name} · ${roleLabel[r.role] ?? r.role}`, date: r.joined as string, status: r.status as string,
    email: r.email as string, role: roleLabel[r.role] ?? r.role,
    info: [
      ["Role", roleLabel[r.role] ?? r.role], ["Email", r.email], ["Phone", r.phone], ["City", r.city], [r.role === "teen" ? "School" : "Work", r.school_or_work],
      ["Date of birth", r.dob], ["Has a login", r.has_login ? "Yes" : "No (from a website form)"], ["Last sign-in", r.last_login], ["Came from", r.source],
      ...(r.g_name ? [["Parent/guardian", `${r.g_name} (${r.g_rel ?? ""})`], ["Guardian phone", r.g_phone], ["Guardian email", r.g_email], ["Guardian consent", r.consent_given ? `Given ${r.consent_on ?? ""}` : "Not given"]] : []),
    ].filter(([, v]) => v).map(([a, b]) => [String(a), String(b)]),
  }));
}

export async function listSignups() {
  if (!sql) return [];
  const rows = await sql`select e.id, e.status, e.role, to_char(e.created_at, 'YYYY-MM-DD') as signed_up, r.title, to_char(r.starts_on, 'YYYY-MM-DD') as starts_on, r.venue,
      p.full_name, p.email, p.phone
    from enrolments e join programme_runs r on r.id = e.run_id join people p on p.id = e.person_id
    order by e.created_at desc`;
  return rows.map((r) => ({
    id: r.id as string, name: `${r.full_name} · ${r.title}`, date: r.signed_up as string, status: r.status as string,
    info: [["Event", r.title], ["Event date", r.starts_on], ["Venue", r.venue], ["Name", r.full_name], ["Attending as", r.role], ["Email", r.email], ["Phone", r.phone]]
      .filter(([, v]) => v).map(([a, b]) => [String(a), String(b)]),
  }));
}

export async function setMemberStatus(roleId: string, status: string, notes: string, actor: string) {
  if (!sql || !memberStatuses.includes(status)) return false;
  const rows = await sql`update roles set status = ${status}, notes = ${notes || null}, updated_at = now() where id = ${roleId} returning person_id`;
  if (!rows.length) return false;
  if (status === "inactive") await sql`update people set session_version = gen_random_uuid() where id = ${rows[0].person_id}
    and not exists (select 1 from roles where person_id = ${rows[0].person_id} and status <> 'inactive')`;
  await sql`insert into audit_log (actor, action, record) values (${actor}, ${"status → " + status}, ${"roles/" + roleId})`;
  return true;
}

export async function setSignupStatus(id: string, status: string, actor: string) {
  if (!sql || !signupStatuses.includes(status)) return false;
  const rows = await sql`update enrolments set status = ${status} where id = ${id} returning id`;
  if (rows.length) await sql`insert into audit_log (actor, action, record) values (${actor}, ${"status → " + status}, ${"enrolments/" + id})`;
  return rows.length > 0;
}
