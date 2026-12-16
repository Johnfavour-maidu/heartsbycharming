import { Suspense } from "react";
import Link from "next/link";
import { countSubmissions, listDonations, listSubmissions, listSubscribers } from "@/lib/data";
import { formMeta } from "@/lib/forms";
import { AdminGate, AdminLoading, formTypes } from "./AdminShell";

async function Overview() {
  const counts = await Promise.all(formTypes.map(async (t) => ({ t, ...(await countSubmissions(t)) })));
  const [subs, donations] = await Promise.all([listSubscribers(), listDonations()]);
  const recent = (await Promise.all(formTypes.map((t) => listSubmissions(t, 20)))).flat().sort((a, b) => b.item.createdAt.localeCompare(a.item.createdAt)).slice(0, 8);
  const paid = donations.filter((d) => d.status === "success");
  return (
    <>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Overview</h1>
      <p className="mt-1 text-brown">Everything submitted through the website, in one place.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {counts.map((c) => (
          <Link key={c.t} href={`/admin/${c.t}`} className="rounded-3xl bg-white p-6 ring-1 ring-brown/10 hover:ring-gold">
            <p className="text-sm font-semibold text-brown">{formMeta[c.t].plural}</p>
            <p className="mt-2 font-display text-4xl font-extrabold">{c.total}</p>
            {c.new > 0 && <p className="mt-1 text-sm font-bold text-gold">{c.new} new</p>}
          </Link>
        ))}
        <Link href="/admin/newsletter" className="rounded-3xl bg-white p-6 ring-1 ring-brown/10 hover:ring-gold">
          <p className="text-sm font-semibold text-brown">Newsletter subscribers</p>
          <p className="mt-2 font-display text-4xl font-extrabold">{subs.length}</p>
        </Link>
        <Link href="/admin/donations" className="rounded-3xl bg-white p-6 ring-1 ring-brown/10 hover:ring-gold">
          <p className="text-sm font-semibold text-brown">Successful donations</p>
          <p className="mt-2 font-display text-4xl font-extrabold">₦{paid.reduce((s, d) => s + d.amount, 0).toLocaleString("en-NG")}</p>
          <p className="mt-1 text-sm text-brown">{paid.length} gifts</p>
        </Link>
      </div>
      <h2 className="mt-12 font-display text-2xl font-extrabold">Latest submissions</h2>
      <div className="mt-4 overflow-hidden rounded-3xl bg-white ring-1 ring-brown/10">
        {recent.length === 0 && <p className="p-6 text-brown">Nothing yet — new form submissions will appear here.</p>}
        {recent.map(({ item }) => (
          <Link key={item.id} href={`/admin/${item.type}#${item.id}`} className="flex flex-wrap items-center justify-between gap-2 border-b border-brown/10 px-6 py-4 last:border-0 hover:bg-cream">
            <span className="font-semibold">{String(item.data.fullName ?? item.data.firstName ?? item.data.name ?? item.data.organisation ?? "—")}</span>
            <span className="text-sm text-brown">{formMeta[item.type].label} · {new Date(item.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</span>
            {item.status === "new" && <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold">new</span>}
          </Link>
        ))}
      </div>
    </>
  );
}

type Query = Promise<Record<string, string | string[] | undefined>>;

function DemoOverview() {
  const names = "Ada Tunde Zara Emeka Kemi Musa Ijeoma David Aisha Femi Amaka Chidi Grace Bisi Uche Kunle Bola Esther".split(" ");
  const cities = ["Lagos", "Enugu", "Abuja", "Ibadan", "Uyo", "Kaduna"];
  const examples = {
    mentorship: ["Choosing a career", "Preparing for exams", "Public speaking", "Building confidence", "Study planning", "Finding scholarships"],
    volunteer: ["School outreach support", "Event photography", "Registration desk", "Social media", "Workshop logistics", "Reading club"],
    partner: ["Sponsor 40 school kits", "Offer a training venue", "Donate books", "Host a career day", "Provide internet access", "Sponsor transport"],
    mentor: ["Software engineer • Saturdays", "Teacher • weekly", "Nurse • fortnightly", "Writer • monthly", "Accountant • weekends", "Designer • weekly"],
    join: ["Teens in Focus", "Leadership skills", "Career guidance", "Community service", "Creative skills", "Education support"],
    story: ["I spoke at assembly for the first time.", "My mentor helped me plan my week.", "I started a book club.", "I applied for a scholarship.", "We organised a clean-up.", "I taught a friend to design flyers."],
    contact: ["When does registration close?", "Can our school host an outreach?", "Is the session online?", "How can parents help?", "Can I donate books?", "Where is the next workshop?"],
  };
  const groups = [...formTypes.map(t => formMeta[t].plural), "Newsletter", "Donations"];
  const amounts = [5000, 10000, 25000, 15000, 50000, 20000];
  const sections = groups.map((label, g) => {
    const type = formTypes[g];
    const rows = Array.from({ length: 12 }, (_, i) => {
      const id = g * 12 + i + 1;
      const city = cities[(i + g) % cities.length];
      const name = type === "partner" ? city + (i < 6 ? " Demo Academy" : " Demo Trust") : names[(id + g) % names.length] + " " + String.fromCharCode(65 + id % 26) + ".";
      const date = new Date(Date.UTC(2026, 11, 16 - i * 3 - g)).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
      const status = type ? ["New", "In progress", "Done"][i % 3] : label === "Newsletter" ? "Subscribed" : ["Success", "Success", "Pending", "Success", "Failed"][i % 5];
      const amount = amounts[i % amounts.length];
      const detail = type ? examples[type][i % 6] : label === "Newsletter" ? ["Homepage", "Footer", "Event sign-up"][i % 3] : "₦" + amount.toLocaleString("en-NG") + " · DEMO-" + id;
      return { id, name, city, date, status, detail, amount };
    });
    return { label, rows };
  });
  const paid = sections[sections.length - 1].rows.filter(r => r.status === "Success");
  return <>
    <Link href="/admin" className="font-bold underline">Back to live overview</Link>
    <h1 className="mt-5 font-display text-4xl font-extrabold">Demo dashboard</h1>
    <p className="my-5 rounded-2xl bg-gold/20 p-4">Read-only · {sections.length * 12} fictional records · November–December 2026. Open a section below to explore. Sidebar links return to live data.</p>
    <div className="mb-6 rounded-3xl bg-brown-ink p-6 text-cream">
      <p>Successful demo donations · {paid.length} gifts</p>
      <strong className="text-3xl">₦{paid.reduce((sum, r) => sum + r.amount, 0).toLocaleString("en-NG")}</strong>
    </div>
    {sections.map(({ label, rows }) => <details key={label} className="mb-3 rounded-2xl bg-white p-5 ring-1 ring-brown/10">
      <summary className="cursor-pointer font-bold">{label} · {rows.length}</summary>
      {rows.map(r => <div key={r.id} className="mt-4 flex flex-wrap justify-between gap-2 border-t border-brown/10 pt-4">
        <div className="min-w-0 break-words"><strong>{r.name} · {r.city}</strong><p>{r.detail}</p><p className="text-sm text-brown">demo{r.id}@example.com</p></div>
        <div className="text-sm">{r.date} · <strong>{r.status}</strong></div>
      </div>)}
    </details>)}
  </>;
}

async function Dashboard({ query }: { query: Query }) {
  if ((await query).demo === "1") return <DemoOverview />;
  return <><Link href="/admin?demo=1" className="mb-6 inline-block rounded-full bg-gold px-5 py-3 font-bold text-brown-ink">Explore demo data</Link><Overview /></>;
}

export default function AdminHome({ searchParams }: { searchParams: Query }) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminGate active="/admin"><Dashboard query={searchParams} /></AdminGate>
    </Suspense>
  );
}
