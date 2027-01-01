import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { PageHero } from "@/components/site/ui";
import { db } from "@/lib/db";
import { records } from "@/lib/website";
import { currentMember } from "@/lib/members";
import { joinEvent, leaveEvent, signOutMember } from "@/app/actions/account";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

const statusText: Record<string, string> = {
  applied: "Waiting for review. Our team will contact you soon.",
  approved: "Approved. Welcome to Hearts by Charming!",
  active: "Active",
  inactive: "Inactive",
};
const roleName: Record<string, string> = { teen: "Teen", mentor: "Mentor", facilitator: "Facilitator", volunteer: "Volunteer", partner: "Partner" };

const typed = <T,>(p: PromiseLike<unknown>) => Promise.resolve(p).then((r) => r as T[]);

type Ev = { id: string; name: string; date?: string; venue?: string; body?: string; status?: string };
type Enrolment = { id: string; event_key: string; title: string; starts_on: string | null; venue: string | null; status: string };
type Match = { other: string; starts_on: string | null; frequency: string | null; status: string };

async function Dashboard({ query }: { query: Promise<Record<string, string | string[] | undefined>> }) {
  await connection();
  const me = await currentMember();
  if (!me) redirect("/account/sign-in");
  const q = await query;
  const sql = db();
  const isMentor = me.roles.some((r) => r.role === "mentor");
  const [enrolments, matches, guardians, events] = await Promise.all([
    typed<Enrolment>(sql`select e.id, r.event_key, r.title, to_char(r.starts_on, 'YYYY-MM-DD') as starts_on, r.venue, e.status
      from enrolments e join programme_runs r on r.id = e.run_id where e.person_id = ${me.id} and e.status <> 'cancelled' order by r.starts_on nulls last`),
    typed<Match>(isMentor
      ? sql`select p.full_name as other, to_char(m.starts_on, 'YYYY-MM-DD') as starts_on, m.frequency, m.status from mentorships m join people p on p.id = m.teen_id where m.mentor_id = ${me.id} and m.status <> 'completed'`
      : sql`select p.full_name as other, to_char(m.starts_on, 'YYYY-MM-DD') as starts_on, m.frequency, m.status from mentorships m join people p on p.id = m.mentor_id where m.teen_id = ${me.id} and m.status <> 'completed'`),
    typed<{ full_name: string; relationship: string; phone: string }>(sql`select full_name, relationship, phone from guardians where teen_id = ${me.id}`),
    typed<Ev>(records("events")),
  ]);
  const today = new Date().toISOString().slice(0, 10);
  const joined = new Set(enrolments.map((e) => e.event_key));
  const open = events.filter((e) => (!e.status || e.status === "Published") && !joined.has(e.id) && (!e.date || !/^\d{4}-\d{2}-\d{2}$/.test(e.date) || e.date >= today));
  const approved = me.roles.some((r) => r.status === "approved" || r.status === "active");
  const card = "rounded-[2rem] bg-white p-6 ring-1 ring-brown/10 sm:p-8";

  return (
    <>
      <PageHero slim eyebrow="My account" title={<>Hi, {me.full_name.split(" ")[0]}.</>} intro={<p>{q.welcome ? "Your account is ready. Our team will review it and be in touch." : "Here's everything about your journey with Hearts by Charming."}</p>}>
        <form action={signOutMember}><button className="rounded-full bg-cream/10 px-5 py-2.5 text-sm font-bold text-cream hover:bg-cream/20">Sign out</button></form>
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:px-8 lg:grid-cols-2">
        {q.joined && <p role="status" className="rounded-2xl bg-gold-soft px-5 py-3 font-semibold lg:col-span-2">You&rsquo;re signed up. We&rsquo;ll send you the details before the event.</p>}
        <div className={card}>
          <h2 className="font-display text-2xl font-extrabold">Your registration</h2>
          <ul className="mt-4 space-y-3">
            {me.roles.map((r) => (
              <li key={r.role} className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-gold px-3 py-1 text-sm font-bold">{roleName[r.role] ?? r.role}</span>
                <span className="text-brown">{statusText[r.status] ?? r.status}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            {[["Email", me.email], ["Phone", me.phone], ["City", me.city], [isMentor ? "Work" : "School", me.school_or_work], ["Date of birth", me.date_of_birth]].filter(([, v]) => v).map(([k, v]) => (
              <div key={k}><dt className="font-semibold text-brown/70">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
          {guardians[0] && <p className="mt-5 rounded-2xl bg-sand/70 p-4 text-sm"><strong>Parent or guardian:</strong> {guardians[0].full_name} ({guardians[0].relationship}), {guardians[0].phone}</p>}
          <p className="mt-5 text-sm text-brown/80">Need to change something? Message us on WhatsApp and we&rsquo;ll update it for you.</p>
        </div>

        <div className={card}>
          <h2 className="font-display text-2xl font-extrabold">{isMentor ? "Your mentees" : "Your mentor"}</h2>
          {matches.length ? (
            <ul className="mt-4 space-y-3">{matches.map((m, i) => (
              <li key={i} className="rounded-2xl bg-sand/70 p-4"><strong>{m.other}</strong><span className="block text-sm text-brown">{[m.frequency && `Meets ${m.frequency.toLowerCase()}`, m.starts_on && `since ${m.starts_on}`, m.status === "paused" && "paused for now"].filter(Boolean).join(" · ")}</span></li>
            ))}</ul>
          ) : (
            <p className="mt-4 text-brown">{isMentor ? "Once you're approved, our team will match you with a teen and let you know here." : "Once you're approved, our team will match you with a mentor and let you know here."}</p>
          )}
        </div>

        <div className={`${card} lg:col-span-2`}>
          <h2 className="font-display text-2xl font-extrabold">Your events</h2>
          {enrolments.length ? (
            <ul className="mt-4 divide-y divide-brown/10">{enrolments.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span><strong>{e.title}</strong><span className="block text-sm text-brown">{[e.starts_on, e.venue].filter(Boolean).join(" · ")}</span></span>
                <span className="flex items-center gap-3">
                  <span className="rounded-full bg-sand px-3 py-1 text-sm font-semibold capitalize">{e.status}</span>
                  {e.status === "registered" && <form action={leaveEvent}><input type="hidden" name="enrolment" value={e.id} /><button className="text-sm font-semibold underline">Cancel</button></form>}
                </span>
              </li>
            ))}</ul>
          ) : <p className="mt-4 text-brown">You haven&rsquo;t signed up for any events yet.</p>}

          <h3 className="mt-8 font-display text-xl font-extrabold">Upcoming events you can join</h3>
          {!approved && open.length > 0 && <p className="mt-2 text-sm text-brown/80">You can sign up now. Your place is confirmed once your account is approved.</p>}
          {open.length ? (
            <ul className="mt-4 grid gap-4 md:grid-cols-2">{open.map((e) => (
              <li key={e.id} className="rounded-2xl bg-sand/70 p-5">
                <strong className="text-lg">{e.name}</strong>
                <span className="block text-sm text-brown">{[e.date, e.venue].filter(Boolean).join(" · ")}</span>
                {e.body && <p className="mt-2 line-clamp-3 text-sm text-brown">{e.body}</p>}
                <form action={joinEvent} className="mt-4"><input type="hidden" name="event" value={e.id} /><button className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold hover:bg-gold-light">Sign me up</button></form>
              </li>
            ))}</ul>
          ) : <p className="mt-2 text-brown">No events are open right now. Check back soon.</p>}
        </div>
      </section>
    </>
  );
}

export default function AccountPage({ searchParams }: PageProps<"/account">) {
  return <Suspense fallback={<p className="p-10">Opening your account…</p>}><Dashboard query={searchParams} /></Suspense>;
}
