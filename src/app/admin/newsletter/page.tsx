import { Suspense } from "react";
import { listSubscribers } from "@/lib/data";
import { AdminGate, AdminLoading } from "../AdminShell";

async function List() {
  const subs = await listSubscribers();
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">Newsletter</h1>
          <p className="mt-1 text-brown">{subs.length} subscribers. Download the list and import it into your email tool (for example Brevo or Mailchimp) to send a newsletter.</p>
        </div>
        {subs.length > 0 && <a href="/admin/export?type=newsletter" className="rounded-full bg-brown-ink px-5 py-3 text-sm font-bold text-cream">Download CSV</a>}
      </div>
      <div className="mt-8 overflow-hidden rounded-3xl bg-white ring-1 ring-brown/10">
        {subs.length === 0 && <p className="p-6 text-brown">No subscribers yet.</p>}
        {subs.map((s) => (
          <div key={s.email} className="flex flex-wrap justify-between gap-2 border-b border-brown/10 px-6 py-3 last:border-0">
            <a href={`mailto:${s.email}`} className="font-semibold">{s.email}</a>
            <span className="text-sm text-brown">{new Date(s.createdAt).toLocaleDateString("en-GB", { dateStyle: "medium" })}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export default function NewsletterAdmin() {
  return <Suspense fallback={<AdminLoading />}><AdminGate active="/admin/newsletter"><List /></AdminGate></Suspense>;
}
