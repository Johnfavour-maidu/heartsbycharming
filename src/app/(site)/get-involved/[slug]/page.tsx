import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pathways } from "@/content/involve";
import { site } from "@/content/site";
import { Arrow, HeartMark } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { JoinForm, MentorForm, PartnerForm, VolunteerForm } from "@/components/forms/SiteForms";
import { Reveal } from "@/components/Reveal";

const forms: Record<string, React.ReactNode> = {
  volunteer: <VolunteerForm />,
  partner: <PartnerForm />,
  mentor: <MentorForm />,
  join: <JoinForm />,
};

const applyTitle: Record<string, string> = {
  volunteer: "Apply to volunteer",
  partner: "Let’s talk partnership",
  mentor: "Mentor expression of interest",
  join: "Teen community registration",
};

export function generateStaticParams() {
  return pathways.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/get-involved/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = pathways.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.short } : {};
}

const listTitles: Record<string, [string, string]> = {
  volunteer: ["Ways to volunteer", "Who we're looking for"],
  partner: ["Ways to partner", "Who we partner with"],
  mentor: ["What mentors do", "Who can mentor"],
  join: ["What you'll grow in", "Who can join"],
};

export default async function PathwayPage({ params }: PageProps<"/get-involved/[slug]">) {
  const { slug } = await params;
  const p = pathways.find((x) => x.slug === slug);
  if (!p) notFound();
  const [a, b] = listTitles[p.slug];

  return (
    <>
      <PageHero eyebrow="Get involved" title={p.title} intro={<p>{p.intro}</p>} image={p.image}>
        <Button href="#apply">{p.cta} <Arrow /></Button>
        <Button href="/get-involved" variant="ghost">Other ways to help</Button>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <Reveal className="rounded-[2rem] bg-sand/70 p-8 sm:p-10">
          <h2 className="font-display text-3xl font-extrabold">{a}</h2>
          <ul className="mt-6 space-y-3">
            {p.roles.map((r) => <li key={r} className="flex gap-3 text-lg text-brown"><HeartMark className="mt-1 size-5 shrink-0 text-gold" />{r}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={150} className="rounded-[2rem] bg-brown-ink p-8 text-cream sm:p-10">
          <h2 className="font-display text-3xl font-extrabold">{b}</h2>
          <ul className="mt-6 space-y-3">
            {p.who.map((r) => <li key={r} className="flex gap-3 text-lg text-cream/80"><span className="mt-2.5 size-2 shrink-0 rounded-full bg-gold" />{r}</li>)}
          </ul>
        </Reveal>
        {"commitments" in p && p.commitments && (
          <Reveal variant="zoom" className="rounded-[2rem] bg-gold p-8 sm:p-10 lg:col-span-2">
            <h2 className="font-display text-3xl font-extrabold">Our commitment to you</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.commitments.map((c) => <li key={c} className="flex gap-3 text-lg font-medium"><HeartMark className="mt-1 size-5 shrink-0" />{c}</li>)}
            </ul>
          </Reveal>
        )}
      </section>

      <section id="apply" className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-24 sm:px-8">
        <Reveal variant="zoom" className="grid gap-10 rounded-[2.5rem] bg-brown-deep p-6 text-cream sm:p-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Eyebrow className="text-gold">{p.cta}</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{applyTitle[p.slug]}</h2>
            <p className="mt-4 text-lg text-cream/75">It only takes a few minutes. We&rsquo;ll review your details and get back to you by email or WhatsApp.</p>
            {p.slug === "join" && <p className="mt-6 text-sm text-cream/60">Teens under 18 need a parent or guardian&rsquo;s permission. See our <Link href="/safeguarding" className="underline">safeguarding policy</Link>.</p>}
            <p className="mt-6 text-sm text-cream/60">Questions first? <a href={site.contact.whatsappHref} className="font-bold text-gold-light underline">WhatsApp us</a>.</p>
          </div>
          <div>{forms[p.slug]}</div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
