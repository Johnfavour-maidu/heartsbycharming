import { Suspense } from "react";
import { listDonations } from "@/lib/data";
import { paystackEnabled } from "@/lib/paystack";
import { AdminGate, AdminLoading } from "../AdminShell";

async function List() {
  const items = await listDonations();
  const paid = items.filter((d) => d.status === "success");
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">Donations</h1>
          <p className="mt-1 text-brown">₦{paid.reduce((s, d) => s + d.amount, 0).toLocaleString("en-NG")} received from {paid.length} gifts.</p>
        </div>
        {items.length > 0 && <a href="/admin/export?type=donations" className="rounded-full bg-brown-ink px-5 py-3 text-sm font-bold text-cream">Download CSV</a>}
      </div>
      {!paystackEnabled() && (
        <p className="mt-6 rounded-2xl bg-gold-soft p-5 text-brown-ink">
          Online giving is <b>switched off</b>. To switch it on, add <code>PAYSTACK_SECRET_KEY</code> from your Paystack dashboard to the Vercel environment variables and redeploy.
        </p>
      )}
      <div className="mt-8 overflow-x-auto rounded-3xl bg-white ring-1 ring-brown/10">
        {items.length === 0 ? <p className="p-6 text-brown">No donations yet.</p> : (
          <table className="w-full text-left text-sm">
            <thead className="bg-cream text-xs uppercase tracking-wider text-brown"><tr><th className="px-5 py-3">Date</th><th className="px-5 py-3">Donor</th><th className="px-5 py-3">Amount</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Reference</th></tr></thead>
            <tbody>
              {items.map((d) => (
                <tr key={d.reference} className="border-t border-brown/10">
                  <td className="px-5 py-3">{new Date(d.createdAt).toLocaleDateString("en-GB", { dateStyle: "medium" })}</td>
                  <td className="px-5 py-3">{d.name || "—"}<br /><span className="text-brown">{d.email}</span></td>
                  <td className="px-5 py-3 font-semibold">₦{d.amount.toLocaleString("en-NG")}</td>
                  <td className="px-5 py-3"><span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${d.status === "success" ? "bg-emerald-200" : "bg-sand"}`}>{d.status}</span></td>
                  <td className="px-5 py-3 font-mono text-xs">{d.reference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default function DonationsAdmin() {
  return <Suspense fallback={<AdminLoading />}><AdminGate active="/admin/donations"><List /></AdminGate></Suspense>;
}
