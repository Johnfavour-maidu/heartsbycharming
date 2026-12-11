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

export default function AdminHome() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminGate active="/admin"><Overview /></AdminGate>
    </Suspense>
  );
}
