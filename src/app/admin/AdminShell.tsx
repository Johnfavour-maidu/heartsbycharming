import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { logout } from "@/app/actions/admin";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { formMeta, type FormType } from "@/lib/forms";
import { LoginForm } from "./LoginForm";

export const formTypes = Object.keys(formMeta) as FormType[];

const links: [string, string][] = [
  ["/admin", "Overview"],
  ...formTypes.map((t) => [`/admin/${t}`, formMeta[t].plural] as [string, string]),
  ["/admin/newsletter", "Newsletter"],
  ["/admin/donations", "Donations"],
  ["/admin/settings", "Website settings"],
];

export async function AdminGate({ active, children }: { active: string; children: React.ReactNode }) {
  await connection(); // always evaluate at request time
  if (!adminConfigured()) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-brown-ink px-5 text-cream">
        <div className="max-w-md rounded-[2rem] bg-cream/5 p-8 ring-1 ring-cream/10">
          <h1 className="font-display text-2xl font-extrabold">Admin isn&rsquo;t set up yet</h1>
          <p className="mt-3 text-cream/75">Add an environment variable named <code className="rounded bg-cream/10 px-1.5">ADMIN_PASSWORD</code> (at least 8 characters) in the Vercel project settings, then redeploy.</p>
        </div>
      </main>
    );
  }
  if (!(await isAdmin())) return <LoginForm />;
  return (
    <div className="lg:grid lg:min-h-svh lg:grid-cols-[16rem_1fr]">
      <aside className="bg-brown-ink p-5 text-cream lg:sticky lg:top-0 lg:h-svh">
        <div className="flex items-center justify-between lg:block">
          <Link href="/admin"><Image src="/brand/logo-light.png" alt="Hearts by Charming" width={1308} height={501} className="h-9 w-auto" /></Link>
          <form action={logout} className="lg:hidden"><button className="text-sm font-semibold text-cream/70 underline">Sign out</button></form>
        </div>
        <nav aria-label="Admin" className="mt-5 flex gap-1 overflow-x-auto pb-1 lg:mt-8 lg:flex-col lg:overflow-visible">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={`shrink-0 rounded-xl px-3.5 py-2.5 text-sm font-semibold ${active === href ? "bg-gold text-brown-ink" : "text-cream/80 hover:bg-cream/10"}`}>{label}</Link>
          ))}
        </nav>
        <div className="mt-8 hidden space-y-3 text-sm lg:block">
          <Link href="/" className="block text-cream/70 hover:text-gold-light">← View website</Link>
          <form action={logout}><button className="text-cream/70 hover:text-gold-light">Sign out</button></form>
        </div>
      </aside>
      <main className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}

export function AdminLoading() {
  return <div className="flex min-h-svh items-center justify-center text-brown">Loading…</div>;
}
