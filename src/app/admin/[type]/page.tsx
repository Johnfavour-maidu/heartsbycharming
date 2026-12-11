import { Suspense } from "react";
import { notFound } from "next/navigation";
import { deleteSubmission, updateSubmission } from "@/app/actions/admin";
import { listSubmissions } from "@/lib/data";
import { fieldLabels, formMeta, statuses, type FormType } from "@/lib/forms";
import { AdminGate, AdminLoading, formTypes } from "../AdminShell";

export function generateStaticParams() {
  return formTypes.map((type) => ({ type }));
}

const badge: Record<string, string> = { new: "bg-gold", "in progress": "bg-sky-200", done: "bg-emerald-200" };

async function Inbox({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (!formTypes.includes(type as FormType)) notFound();
  const t = type as FormType;
  const items = await listSubmissions(t);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">{formMeta[t].plural}</h1>
          <p className="mt-1 text-brown">{items.length} total · {items.filter((x) => x.item.status === "new").length} new</p>
        </div>
        {items.length > 0 && <a href={`/admin/export?type=${t}`} className="rounded-full bg-brown-ink px-5 py-3 text-sm font-bold text-cream">Download CSV</a>}
      </div>
      <div className="mt-8 space-y-3">
        {items.length === 0 && <p className="rounded-3xl bg-white p-6 text-brown ring-1 ring-brown/10">No submissions yet.</p>}
        {items.map(({ path, item }) => {
          const title = String(item.data.fullName ?? item.data.firstName ?? item.data.name ?? item.data.organisation ?? "Submission");
          return (
            <details key={item.id} id={item.id} className="group rounded-3xl bg-white ring-1 ring-brown/10 open:ring-gold">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 px-6 py-4">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${badge[item.status]}`}>{item.status}</span>
                <span className="font-display text-lg font-extrabold">{title}</span>
                <span className="ml-auto text-sm text-brown">{new Date(item.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</span>
              </summary>
              <div className="border-t border-brown/10 px-6 py-5">
                <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {Object.entries(item.data).map(([k, v]) => (
                    <div key={k} className={String(v).length > 80 ? "sm:col-span-2" : ""}>
                      <dt className="text-xs font-bold uppercase tracking-wider text-brown/70">{fieldLabels[k] ?? k}</dt>
                      <dd className="mt-0.5 whitespace-pre-wrap break-words">
                        {k.toLowerCase().includes("email") ? <a className="underline" href={`mailto:${v}`}>{String(v)}</a>
                          : k.toLowerCase().includes("phone") && v ? <a className="underline" href={`https://wa.me/${String(v).replace(/\D/g, "").replace(/^0/, "234")}`}>{String(v)}</a>
                          : Array.isArray(v) ? v.join(", ") : v === "yes" ? "✓ Yes" : String(v) || "—"}
                      </dd>
                    </div>
                  ))}
                </dl>
                <form key={`${item.status}|${item.notes ?? ""}`} action={updateSubmission} className="mt-6 flex flex-wrap items-end gap-3 rounded-2xl bg-cream p-4">
                  <input type="hidden" name="path" value={path} />
                  <label className="text-sm font-semibold">Status
                    <select name="status" defaultValue={item.status} className="mt-1 block rounded-xl bg-white px-3 py-2 ring-1 ring-brown/15">
                      {statuses.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </label>
                  <label className="min-w-60 flex-1 text-sm font-semibold">Team notes
                    <input name="notes" defaultValue={item.notes ?? ""} placeholder="e.g. Called guardian, session on Sat" className="mt-1 block w-full rounded-xl bg-white px-3 py-2 ring-1 ring-brown/15" />
                  </label>
                  <button className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold">Save</button>
                </form>
                <form action={deleteSubmission} className="mt-3 flex items-center gap-3 text-sm text-brown">
                  <input type="hidden" name="path" value={path} />
                  <label className="flex items-center gap-2"><input type="checkbox" name="confirm" value="yes" required /> Permanently delete this record (cannot be undone)</label>
                  <button className="font-semibold text-red-700 underline">Delete</button>
                </form>
              </div>
            </details>
          );
        })}
      </div>
    </>
  );
}

export default function TypePage({ params }: PageProps<"/admin/[type]">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ActiveGate params={params} />
    </Suspense>
  );
}

async function ActiveGate({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  return <AdminGate active={`/admin/${type}`}><Inbox params={params} /></AdminGate>;
}
