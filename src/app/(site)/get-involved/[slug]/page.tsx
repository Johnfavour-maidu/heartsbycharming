import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pathways } from "@/content/involve";
import { site } from "@/content/site";
import { Arrow, HeartMark } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";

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
  const subject = encodeURIComponent(`${p.cta} — Hearts by Charming`);

  return (
    <>
      <PageHero eyebrow="Get involved" title={p.title} intro={<p>{p.intro}</p>} image={p.image}>
        <Button href="#apply">{p.cta} <Arrow /></Button>
        <Button href="/get-involved" variant="ghost">Other ways to help</Button>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-sand/70 p-8 sm:p-10">
          <h2 className="font-display text-3xl font-extrabold">{a}</h2>
          <ul className="mt-6 space-y-3">
            {p.roles.map((r) => <li key={r} className="flex gap-3 text-lg text-brown"><HeartMark className="mt-1 size-5 shrink-0 text-gold" />{r}</li>)}
          </ul>
        </div>
        <div className="rounded-[2rem] bg-brown-ink p-8 text-cream sm:p-10">
          <h2 className="font-display text-3xl font-extrabold">{b}</h2>
          <ul className="mt-6 space-y-3">
            {p.who.map((r) => <li key={r} className="flex gap-3 text-lg text-cream/80"><span className="mt-2.5 size-2 shrink-0 rounded-full bg-gold" />{r}</li>)}
          </ul>
        </div>
        {"commitments" in p && p.commitments && (
          <div className="rounded-[2rem] bg-gold p-8 sm:p-10 lg:col-span-2">
            <h2 className="font-display text-3xl font-extrabold">Our commitment to you</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.commitments.map((c) => <li key={c} className="flex gap-3 text-lg font-medium"><HeartMark className="mt-1 size-5 shrink-0" />{c}</li>)}
            </ul>
          </div>
        )}
      </section>

      <section id="apply" className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-24 sm:px-8">
        <div className="rounded-[2.5rem] bg-brown-deep p-8 text-cream sm:p-14">
          <Eyebrow>{p.cta}</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Online applications open soon.</h2>
          <p className="mt-4 max-w-2xl text-lg text-cream/75">
            In the meantime, send us a message with your name, location and a short note about why you&rsquo;d like to get involved
            {p.slug === "join" ? ", plus your age and your parent or guardian's name and phone number" : ""}. We&rsquo;ll get back to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.contact.whatsappHref}>Message us on WhatsApp <Arrow /></Button>
            <Button href={`mailto:${site.contact.email}?subject=${subject}`} variant="cream">Email us</Button>
          </div>
          {p.slug === "join" && <p className="mt-6 text-sm text-cream/60">Teens under 18 must have a parent or guardian&rsquo;s permission. See our <Link href="/safeguarding" className="underline">safeguarding policy</Link>.</p>}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
