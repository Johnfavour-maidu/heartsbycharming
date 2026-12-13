import type { Metadata } from "next";
import Link from "next/link";
import { pathways } from "@/content/involve";
import { site } from "@/content/site";
import { Arrow, HeartMark } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { PathwayTabs } from "@/components/site/PathwayTabs";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { JoinForm, MentorForm, VolunteerForm } from "@/components/forms/SiteForms";

export const metadata: Metadata = {
  title: "Get involved",
  description: "Volunteer, become a mentor or join as a teen — find your place in the Hearts by Charming story.",
};

const order = ["volunteer", "mentor", "join"] as const;
const labels: Record<(typeof order)[number], { tab: string; lists: [string, string]; form: React.ReactNode; formTitle: string }> = {
  volunteer: { tab: "Volunteer", lists: ["Ways to volunteer", "Who we're looking for"], form: <VolunteerForm />, formTitle: "Apply to volunteer" },
  mentor: { tab: "Become a Mentor", lists: ["What mentors do", "Who can mentor"], form: <MentorForm />, formTitle: "Mentor expression of interest" },
  join: { tab: "Join as a Teen", lists: ["What you'll grow in", "Who can join"], form: <JoinForm />, formTitle: "Teen community registration" },
};

export default function GetInvolvedPage() {
  const tabs = order.map((slug) => {
    const p = pathways.find((x) => x.slug === slug)!;
    const l = labels[slug];
    return {
      id: slug,
      label: l.tab,
      short: p.short,
      panel: (
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <p className="text-lg leading-relaxed text-brown">{p.intro}</p>
            <div className="rounded-[1.75rem] bg-sand/70 p-6 sm:p-7">
              <h3 className="font-display text-2xl font-extrabold">{l.lists[0]}</h3>
              <ul className="mt-4 space-y-2.5">
                {p.roles.map((r) => <li key={r} className="flex gap-3 text-brown"><HeartMark className="mt-1 size-4 shrink-0 text-gold-deep" />{r}</li>)}
              </ul>
            </div>
            <div className="rounded-[1.75rem] bg-brown-ink p-6 text-cream sm:p-7">
              <h3 className="font-display text-2xl font-extrabold">{l.lists[1]}</h3>
              <ul className="mt-4 space-y-2.5">
                {p.who.map((r) => <li key={r} className="flex gap-3 text-cream/80"><span className="mt-2 size-2 shrink-0 rounded-full bg-gold" />{r}</li>)}
              </ul>
            </div>
            {"commitments" in p && p.commitments && (
              <div className="rounded-[1.75rem] bg-gold p-6 sm:p-7">
                <h3 className="font-display text-2xl font-extrabold">Our commitment to you</h3>
                <ul className="mt-4 space-y-2.5">
                  {p.commitments.map((c) => <li key={c} className="flex gap-3 font-medium"><HeartMark className="mt-1 size-4 shrink-0" />{c}</li>)}
                </ul>
              </div>
            )}
          </div>
          <div className="self-start rounded-[2rem] bg-brown-deep p-6 text-cream sm:p-10">
            <Eyebrow className="text-gold">{p.cta}</Eyebrow>
            <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{l.formTitle}</h3>
            <p className="mt-3 text-cream/75">It only takes a few minutes. We&rsquo;ll review your details and get back to you by email or WhatsApp.</p>
            {slug === "join" && (
              <p className="mt-3 text-sm text-cream/60">
                Teens under 18 need a parent or guardian&rsquo;s permission. See our <Link href="/safeguarding" className="underline">safeguarding policy</Link>.
              </p>
            )}
            <div className="mt-8">{l.form}</div>
          </div>
        </div>
      ),
    };
  });

  return (
    <>
      <PageHero
        compact
        eyebrow="Get involved"
        title={<>Find your place in <span className="text-gold">the story.</span></>}
        intro={<p>Volunteer your time, mentor a teenager, or join our teen community. Pick a path below and sign up right here.</p>}
        image="/images/banners/tif25-160.webp"
        imageAlt="Volunteers and team members at Teens in Focus 2025"
        sticker="Pick your path ✦"
      />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <Reveal>
          <PathwayTabs tabs={tabs} />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <Link href="/donate" className="group flex h-full flex-col justify-between gap-6 rounded-[2rem] bg-gold p-7 text-brown-ink transition hover:-translate-y-1 sm:p-8">
              <HeartMark className="size-8" />
              <div>
                <p className="font-display text-3xl font-extrabold">Rather give?</p>
                <p className="mt-1 font-medium text-brown-ink/80">Fund mentorship, learning resources and scholarships for teenagers.</p>
                <span className="mt-4 inline-flex items-center gap-2 font-bold">Donate <Arrow /></span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <Link href="/get-involved/partner" className="group flex h-full flex-col justify-between gap-6 rounded-[2rem] bg-brown-ink p-7 text-cream transition hover:-translate-y-1 sm:p-8">
              <span className="w-fit rounded-full bg-cream/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-gold">For organisations</span>
              <div>
                <p className="font-display text-3xl font-extrabold">Church, school or business?</p>
                <p className="mt-1 text-cream/75">Let&rsquo;s reach more teenagers together.</p>
                <span className="mt-4 inline-flex items-center gap-2 font-bold text-gold-light">Partner with us <Arrow /></span>
              </div>
            </Link>
          </Reveal>
        </div>
        <p className="mt-6 text-sm text-brown/80">Questions first? <a href={site.contact.whatsappHref} className="font-bold underline">WhatsApp us</a>.</p>
      </section>

      <CtaBand />
    </>
  );
}
