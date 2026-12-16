import type { Metadata } from "next";
import Image from "next/image";
import { pathways } from "@/content/involve";
import { site, tif2025, upcomingEvent } from "@/content/site";
import { Arrow, HeartMark } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { PartnerForm } from "@/components/forms/SiteForms";
import { PrefillButton } from "@/components/site/PrefillButton";

export const metadata: Metadata = {
  title: "Partner with us",
  description: "Churches, schools, businesses and NGOs — partner with Hearts by Charming to reach, guide and empower more teenagers.",
};

const p = pathways.find((x) => x.slug === "partner")!;

const partnerSteps = [
  { title: "We talk", text: "Tell us about your organisation and what you’d like to support. No commitment." },
  { title: "We shape a plan together", text: "We agree what the partnership looks like, built around what you can offer." },
  { title: "We deliver it together", text: "From sponsoring an event to hosting a school outreach, we make it happen side by side." },
  { title: "We share the results", text: "We let you know what your support made possible for teenagers." },
];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Partner with us"
        title={<>Let&rsquo;s reach more teenagers <span className="text-gold">together.</span></>}
        intro={<p>{p.intro}</p>}
        image={p.image}
        imageAlt="Partners and team at Teens in Focus 2025"
        sticker="For organisations ✦"
      >
        <Button href="#partner-form">{p.cta} <Arrow /></Button>
        <a
          href="/hearts-by-charming-profile.pdf"
          download
          className="group inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold text-cream ring-1 ring-cream/25 transition hover:-translate-y-0.5 hover:bg-cream/10"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>
          Download our profile <span className="text-xs font-semibold opacity-60">PDF</span>
        </a>
      </PageHero>

      {/* WHY PARTNER — track record */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Eyebrow>Why partner with us</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">We&rsquo;ve done it before, and we&rsquo;re just getting started.</h2>
            <p className="mt-4 text-lg leading-relaxed text-brown">
              Our maiden Teens in Focus conference, <em>&ldquo;{tif2025.theme}&rdquo;</em>, brought teenagers together on {tif2025.date} at {tif2025.venue}.
              It was made possible by partners who share our heart for the next generation.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl bg-sand/70 px-4 sm:px-6 py-4 ring-1 ring-brown/10">
              <span className="text-sm font-semibold text-brown/70">Teens in Focus 2025 partners</span>
              <div className="flex flex-nowrap items-center gap-3 whitespace-nowrap font-display text-[clamp(0.875rem,4.4vw,1.125rem)] font-extrabold sm:gap-6 sm:text-xl">
                {tif2025.partners.map((name) => <span key={name}>{name}</span>)}
              </div>
            </div>
          </Reveal>
          <Reveal variant="tilt" delay={150} className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/3] rotate-2 overflow-hidden rounded-[2rem] shadow-2xl">
              <Image src="/images/banners/tif25-158.webp" alt="Teenagers celebrating with certificates at Teens in Focus 2025" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* WAYS + WHO */}
      <section className="bg-brown-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Ways to <span className="text-gold">partner.</span></h2>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {p.roles.map((r, i) => (
              <Reveal as="li" key={r} delay={i * 80} className="flex items-start gap-3 rounded-2xl bg-cream/5 p-5 ring-1 ring-cream/10">
                <span className="font-display text-sm font-extrabold text-gold">0{i + 1}</span>
                <span className="font-display text-lg font-bold leading-snug">{r}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-12">
            <p className="text-sm font-extrabold uppercase tracking-widest text-gold">Who we partner with</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.who.map((w) => <li key={w} className="rounded-full bg-cream/10 px-4 py-2.5 font-semibold">{w}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* HOW PARTNERSHIP WORKS */}
      <section className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 lg:pt-16">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>How partnership works</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Simple, from first chat to results.</h2>
          </div>
          <p className="max-w-sm font-semibold text-brown">No long forms or heavy paperwork to start. It begins with a conversation.</p>
        </Reveal>
        <ol className="relative mt-8 grid gap-4 md:grid-cols-4">
          {partnerSteps.map((st, i) => (
            <Reveal as="li" key={st.title} delay={i * 120} className="relative rounded-[1.75rem] bg-sand/70 p-6 ring-1 ring-brown/10">
              <span className="relative grid size-14 place-items-center rounded-full bg-brown-ink font-display text-xl font-extrabold text-gold ring-4 ring-cream">{i + 1}</span>
              <h3 className="mt-5 font-display text-xl font-extrabold">{st.title}</h3>
              <p className="mt-1 leading-relaxed text-brown">{st.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* SPONSOR TIF 2027 */}
      <section className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 lg:pt-16">
        <Reveal variant="zoom" className="relative isolate overflow-hidden rounded-[2.5rem] bg-gold p-8 text-brown-ink sm:p-12">
          <div aria-hidden className="anim-shimmer pointer-events-none absolute inset-y-0 -left-1/3 -z-10 w-1/3 skew-x-12 bg-cream/30 blur-xl" />
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-brown-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-gold">Biggest opportunity</span>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Sponsor {upcomingEvent.name}.</h2>
              <p className="mt-3 text-lg font-medium text-brown-ink/80">
                Our {upcomingEvent.edition.toLowerCase()} is coming. Put your organisation behind a day that helps teenagers discover their identity, purpose and potential.
              </p>
            </div>
            <PrefillButton
              target="partner-form"
              name="interest"
              value="Sponsor a programme"
              className="group inline-flex items-center gap-2 rounded-full bg-brown-ink px-7 py-4 font-bold text-cream transition hover:-translate-y-0.5"
            >
              Talk to us about sponsoring <Arrow />
            </PrefillButton>
          </div>
        </Reveal>
      </section>

      {/* FORM */}
      <section id="partner-form" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 lg:py-16">
        <Reveal variant="zoom" className="grid gap-10 rounded-[2.5rem] bg-brown-deep p-6 text-cream sm:p-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Eyebrow className="text-gold">{p.cta}</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Let&rsquo;s talk partnership.</h2>
            <p className="mt-4 text-lg text-cream/75">Tell us a little about your organisation and how you&rsquo;d like to help. We&rsquo;ll get back to you by email or WhatsApp.</p>
            <ul className="mt-6 space-y-2 text-cream/80">
              <li className="flex gap-2"><HeartMark className="mt-1 size-4 shrink-0 text-gold" />No commitment. It&rsquo;s just a conversation.</li>
              <li className="flex gap-2"><HeartMark className="mt-1 size-4 shrink-0 text-gold" />We&rsquo;ll shape the partnership around what you can offer.</li>
            </ul>
            <p className="mt-6 text-sm text-cream/60">Prefer to talk first? <a href={site.contact.whatsappHref} className="font-bold text-gold-light underline">WhatsApp us</a> or email <a href={`mailto:${site.contact.email}`} className="font-bold text-gold-light underline">{site.contact.email}</a>.</p>
          </div>
          <div><PartnerForm /></div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
