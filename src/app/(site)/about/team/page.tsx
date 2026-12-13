import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { founder, team } from "@/content/team";
import { Arrow, HeartMark } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Founder & team",
  description: "Meet Ezi Esther Isioma (Charming), founder of Hearts by Charming, and the team serving teenagers with her.",
};

const founderQuote =
  "We believe that the teenage years are too important to be navigated without guidance, encouragement, and positive influence.";

const openRoles = [
  { role: "Mentors", text: "Walk with teenagers one-on-one or in small groups.", href: "/get-involved/mentor" },
  { role: "Event volunteers", text: "Registration, protocol, welfare and logistics.", href: "/get-involved/volunteer" },
  { role: "Facilitators", text: "Lead sessions and small-group discussions.", href: "/get-involved/volunteer" },
  { role: "Media & content", text: "Photography, video, design and social content.", href: "/get-involved/volunteer" },
  { role: "Outreach", text: "School visits and community service projects.", href: "/get-involved/volunteer" },
];

export default function TeamPage() {
  return (
    <>
      {/* HERO */}
      <PageHero
        compact
        animated
        sticker="Our team ✦"
        eyebrow="Founder & team"
        title={<>The hearts behind <span className="text-gold">Hearts by Charming.</span></>}
        intro={<p>A team of young professionals and volunteers united by one calling: to walk closely with teenagers as they discover who they are.</p>}
        image="/images/banners/tif25-160.webp"
        imageAlt="The Hearts by Charming team at Teens in Focus 2025"
      >
        <Button href="#team">Meet the team <Arrow /></Button>
        <Button href="#join" variant="ghost">Join the team</Button>
      </PageHero>

      {/* FOUNDER */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-16">
        <Reveal variant="tilt" className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] -rotate-2 overflow-hidden rounded-[2rem] shadow-2xl">
            <Image src={founder.photo} alt={`${founder.name} (${founder.known})`} fill priority sizes="(min-width:1024px) 30vw, 80vw" className="object-cover object-top" />
          </div>
          <span className="absolute -right-3 top-6 rotate-6 rounded-full bg-gold px-4 py-2 text-sm font-extrabold text-brown-ink shadow-lg">Founder ✦</span>
        </Reveal>
        <Reveal>
          <Eyebrow>{founder.role}</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{founder.name}</h2>
          <p className="mt-1 font-display text-xl font-bold text-gold-deep">&ldquo;{founder.known}&rdquo;</p>

          <Reveal variant="zoom" delay={250} as="figure" className="relative mt-8 rounded-[1.75rem] bg-brown-ink p-6 text-cream shadow-xl sm:p-7">
            <span aria-hidden className="absolute -top-5 left-6 font-display text-7xl leading-none text-gold">&ldquo;</span>
            <blockquote className="font-display text-xl font-bold leading-snug sm:text-2xl">{founderQuote}</blockquote>
            <figcaption className="mt-3 text-sm font-bold uppercase tracking-widest text-gold">Charming, in her own words</figcaption>
          </Reveal>

          <div className="mt-6 space-y-4 text-lg leading-relaxed text-brown">
            {founder.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-7"><Button href="/about#story" variant="dark">Read Charming&rsquo;s story <Arrow /></Button></div>
        </Reveal>
      </section>

      {/* TEAM */}
      <section id="team" className="scroll-mt-24 bg-brown-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Meet the <span className="text-gold">team.</span></h2>
            <p className="font-semibold text-cream/60">Tap a card to read their bio and see them in full colour.</p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={(i % 4) * 70}>
                <details className="group overflow-hidden rounded-[1.75rem] bg-cream/5 ring-1 ring-cream/10 transition open:bg-cream/10 open:ring-gold/40">
                  <summary className="block cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <div className="relative aspect-[4/5] overflow-hidden bg-brown">
                      <Image src={m.photo} alt={m.name} fill sizes="(min-width:1024px) 22vw, (min-width:480px) 45vw, 90vw" className="object-cover object-top grayscale sepia-[.35] contrast-[1.05] transition duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:sepia-0 group-open:grayscale-0 group-open:sepia-0" />
                      {/* Brand tint so every photo reads as one set; fades to true colour on hover/open */}
                      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-gold/45 via-gold/20 to-brown-ink/70 mix-blend-multiply transition duration-700 group-hover:opacity-0 group-open:opacity-0" />
                      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brown-ink/60 to-transparent" />
                    </div>
                    <div className="flex items-start gap-3 p-5">
                      <div className="flex-1">
                        <h3 className="font-display text-xl font-extrabold leading-tight">{m.name}</h3>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-gold-light">{m.role}</p>
                      </div>
                      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-brown-ink transition-transform duration-300 group-open:rotate-45">
                        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                      </span>
                    </div>
                    {m.why && (
                      <p className="mx-5 -mt-1 mb-5 border-l-2 border-gold pl-3 text-sm italic leading-snug text-cream/85">
                        <span className="not-italic font-bold text-gold">Why I serve: </span>&ldquo;{m.why}&rdquo;
                      </p>
                    )}
                  </summary>
                  <p className="px-5 pb-6 text-sm leading-relaxed text-cream/75">{m.bio}</p>
                </details>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* JOIN THE TEAM */}
      <section id="join" className="scroll-mt-24 bg-cream text-brown-ink">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-16">
          <Reveal>
            <Eyebrow>We&rsquo;re growing</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Join the team.</h2>
            <p className="mt-4 text-lg text-brown">
              We&rsquo;re always looking for people with a heart for teenagers. Pick a role and fill in a short form, and we&rsquo;ll get in touch.
            </p>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {openRoles.map((r, i) => (
              <Reveal as="li" key={r.role} delay={i * 80}>
                <Link href={r.href} className="group flex h-full items-center gap-4 rounded-2xl bg-sand/70 px-5 py-4 ring-1 ring-brown/10 transition hover:-translate-y-0.5 hover:bg-gold">
                  <HeartMark className="size-5 shrink-0 text-gold-deep group-hover:text-brown-ink" />
                  <span className="flex-1">
                    <span className="block font-display text-lg font-extrabold">{r.role}</span>
                    <span className="block text-sm text-brown group-hover:text-brown-ink">{r.text}</span>
                  </span>
                  <Arrow />
                </Link>
              </Reveal>
            ))}
            <Reveal as="li" delay={400} className="flex items-center rounded-2xl bg-brown-ink px-5 py-4 text-cream">
              <p className="text-sm leading-snug">
                <span className="font-display text-base font-extrabold text-gold">Not sure where you fit?</span>{" "}
                <Link href="/contact" className="font-bold underline decoration-gold underline-offset-4">Talk to us</Link> and we&rsquo;ll help you find your place.
              </p>
            </Reveal>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
