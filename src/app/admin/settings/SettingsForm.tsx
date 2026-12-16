"use client";

import { useActionState } from "react";
import { saveSettings } from "@/app/actions/admin";
import type { Settings } from "@/lib/settings";

const input = "mt-1 block w-full rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-brown/15 focus:outline-none focus:ring-2 focus:ring-gold";

function Card({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-3xl bg-white p-6 ring-1 ring-brown/10">
      <legend className="sr-only">{title}</legend>
      <h2 className="font-display text-xl font-extrabold">{title}</h2>
      {hint && <p className="mt-1 text-sm text-brown">{hint}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </fieldset>
  );
}

function F({ label, name, value, className = "" }: { label: string; name: string; value: string | number; className?: string }) {
  return <label className={`block text-sm font-semibold ${className}`}>{label}<input name={name} defaultValue={value} className={input} /></label>;
}

export function SettingsForm({ s, demo=false }: { s: Settings; demo?:boolean }) {
  const [state, action, pending] = useActionState<import("@/lib/forms").FormState,FormData>(demo ? async () => ({ok:true,message:"Practice only. The live website has not changed."}) : saveSettings, { ok: false });
  const teen = [0, 1, 2].map((i) => s.teenTestimonials[i] ?? { quote: "", who: "", context: "", sample: false });
  const sup = [0, 1].map((i) => s.supporterTestimonials[i] ?? { quote: "", who: "", sample: false });
  return (
    <form action={action} className="mt-8 space-y-6">
      <Card title="Announcement bar" hint="The gold strip at the very top of every page.">
        <F label="Text" name="annText" value={s.announcement.text} />
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Link text" name="annLinkText" value={s.announcement.linkText} />
          <F label="Link address (e.g. /donate)" name="annHref" value={s.announcement.href} />
        </div>
      </Card>
      <Card title="Upcoming event" hint="Shown on the home page and the Teens in Focus page.">
        <F label="Event name" name="eventName" value={s.event.name} />
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Date" name="eventDate" value={s.event.date} />
          <F label="Venue" name="eventVenue" value={s.event.venue} />
        </div>
      </Card>
      <Card title="Impact numbers" hint="The four counters on the home page.">
        {s.impact.map((m, i) => (
          <div key={i} className="grid grid-cols-[6rem_4rem_1fr] gap-3">
            <F label="Number" name={`impactValue${i}`} value={m.value} />
            <F label="Suffix" name={`impactSuffix${i}`} value={m.suffix} />
            <F label="Label" name={`impactLabel${i}`} value={m.label} />
          </div>
        ))}
        <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="impactIsSample" value="yes" defaultChecked={s.impactIsSample} className="size-4 accent-[#be9b30]" /> These are still sample figures (shows a small note on the website)</label>
      </Card>
      <Card title="Teen testimonials" hint="Leave a quote empty to hide it. Untick “sample” once a quote is real and you have permission to share it.">
        {teen.map((t, i) => (
          <div key={i} className="rounded-2xl bg-cream p-4">
            <label className="block text-sm font-semibold">Quote {i + 1}<textarea name={`teenQuote${i}`} defaultValue={t.quote} rows={2} className={input} /></label>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <F label="Who (no full names for under-18s)" name={`teenWho${i}`} value={t.who} />
              <F label="Context" name={`teenContext${i}`} value={t.context} />
            </div>
            <label className="mt-3 flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name={`teenSample${i}`} value="yes" defaultChecked={t.sample} className="size-4 accent-[#be9b30]" /> Sample</label>
          </div>
        ))}
      </Card>
      <Card title="Supporter testimonials">
        {sup.map((t, i) => (
          <div key={i} className="rounded-2xl bg-cream p-4">
            <label className="block text-sm font-semibold">Quote {i + 1}<textarea name={`supQuote${i}`} defaultValue={t.quote} rows={2} className={input} /></label>
            <F label="Who" name={`supWho${i}`} value={t.who} className="mt-3" />
            <label className="mt-3 flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name={`supSample${i}`} value="yes" defaultChecked={t.sample} className="size-4 accent-[#be9b30]" /> Sample</label>
          </div>
        ))}
      </Card>
      <div className="sticky bottom-4 flex items-center gap-4 rounded-full bg-brown-ink p-2 pl-6 text-cream shadow-2xl">
        <p className="flex-1 text-sm" role="status">{state.message ?? (demo?"Practice only. No live changes.":"Changes go live on the website as soon as you save.")}</p>
        <button disabled={pending} className="rounded-full bg-gold px-6 py-3 font-bold text-brown-ink disabled:opacity-60">{pending ? "Saving…" : demo?"Practise saving":"Save changes"}</button>
      </div>
    </form>
  );
}

