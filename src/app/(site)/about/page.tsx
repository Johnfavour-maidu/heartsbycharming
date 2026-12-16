import type { Metadata } from "next";
import Image from "next/image";
import { mission, vision, values, site } from "@/content/site";
import { aboutFaqs, whoWeAre, storyShort, storyMilestones, storyParagraphs, storyTitle } from "@/content/story";
import { founder } from "@/content/team";
import { Arrow, HeartMark } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { StoryToggle } from "@/components/site/StoryToggle";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Who we are",
  description:
    "Hearts by Charming is a Christian, teen-focused organisation mentoring teenagers to discover their identity, potential and purpose. Our story, mission, vision and values.",
};

export default function AboutPage() {
  return (
    <>
      {/* 1 · HERO */}
      <PageHero
        eyebrow="About us"
        title={<>Who we <span className="text-gold">are.</span></>}
        intro={<p>{whoWeAre[0]}</p>}
        image="/images/banners/tif25-160.webp"
        imageAlt="The Hearts by Charming team at Teens in Focus 2025"
        compact
        animated
        sticker="Teens in Focus 2025 ✦"
      >
        <Button href="#story">Our story <Arrow /></Button>
        <Button href="/about/team" variant="ghost">Meet the team</Button>
        <DownloadProfile tone="dark" />
      </PageHero>

      {/* Quick-jump chips */}
      <nav aria-label="On this page" className="border-b border-brown/10 bg-sand/60">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8 [scrollbar-width:none]">
          <span className="shrink-0 pr-1 text-xs font-extrabold uppercase tracking-widest text-brown/60">Jump to</span>
          {jumpLinks.map(([label, id], i) => (
            <a key={id} href={`#${id}`} style={{ animationDelay: `${600 + i * 90}ms` }} className="anim-rise shrink-0 rounded-full bg-cream px-4 py-2 text-sm font-bold text-brown-ink ring-1 ring-brown/10 transition hover:bg-brown-ink hover:text-cream">
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2 · OUR STORY */}
      <section id="story" className="scroll-mt-24 bg-cream text-brown-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal variant="tilt" className="relative mx-auto w-full max-w-sm pb-8 pr-8">
              <div className="relative aspect-[4/4.4] -rotate-2 overflow-hidden rounded-[2rem] shadow-2xl">
                <Image src="/images/banners/tif25-34.webp" alt="Charming hosting Teens in Focus 2025" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover object-top" />
              </div>
              <div className="absolute bottom-0 right-0 aspect-square w-[45%] rotate-3 overflow-hidden rounded-[1.5rem] shadow-xl ring-8 ring-cream">
                <Image src="/images/banners/tif25-158.webp" alt="Participants celebrating with certificates at Teens in Focus 2025" fill sizes="200px" className="object-cover" />
              </div>
            </Reveal>
            <Reveal>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
                Born from a burden. <span className="text-gold-deep">Built on love.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-brown">{storyShort}</p>
              <ol className="mt-6 flex flex-wrap items-center gap-2" aria-label="Milestones">
                {storyMilestones.map((m, i) => (
                  <Reveal as="li" variant="zoom" delay={200 + i * 110} key={m.label} className="flex items-center gap-2">
                    <span title={m.text} className="rounded-full bg-sand px-4 py-2 text-sm font-bold text-brown-ink ring-1 ring-brown/10">
                      <span className="mr-1.5 text-gold-deep">0{i + 1}</span>{m.label}
                    </span>
                    {i < storyMilestones.length - 1 && <span aria-hidden className="text-gold-deep">→</span>}
                  </Reveal>
                ))}
              </ol>
            </Reveal>
          </div>

          <StoryToggle>
            <article className="mx-auto mt-10 max-w-3xl border-t border-brown/10 pt-10">
              <div className="flex items-center gap-4">
                <div className="relative size-14 overflow-hidden rounded-full">
                  <Image src={founder.photo} alt="" fill sizes="56px" className="object-cover object-top" />
                </div>
                <div>
                  <p className="font-display text-xl font-extrabold">{storyTitle}</p>
                  <p className="text-sm text-brown">In her own words · {founder.name} (&ldquo;{founder.known}&rdquo;)</p>
                </div>
              </div>
              <div className="mt-8 space-y-6 text-lg leading-relaxed text-brown">
                {storyParagraphs.map((p, i) =>
                  i === 8 ? (
                    <p key={i} className="border-l-4 border-gold py-2 pl-6 font-display text-2xl font-bold leading-snug text-brown-ink">{p}</p>
                  ) : (
                    <p key={i}>{p}</p>
                  ),
                )}
              </div>
            </article>
          </StoryToggle>
        </div>
      </section>

      {/* 3 · MISSION & VISION */}
      <section id="mission" className="relative isolate scroll-mt-24 overflow-hidden bg-brown-ink text-cream">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[32rem] max-w-[max(14rem,50vw)] max-h-[max(14rem,50vw)] rounded-full bg-gold/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <Reveal>
          <Eyebrow className="text-gold">What guides us</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Where we are. <span className="text-gold">Where we&rsquo;re going.</span>
          </h2>
          </Reveal>
          <div className="relative mt-10 grid gap-6 lg:grid-cols-2 lg:gap-0">
            <Reveal className="relative z-10 rounded-[2rem] bg-gold p-7 text-brown-ink shadow-2xl sm:p-10 lg:-rotate-1 lg:mr-[-2rem]">
              <p className="inline-flex rounded-full bg-brown-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-gold">Today · Our mission</p>
              <p className="mt-5 font-display text-xl font-bold leading-snug sm:text-2xl">{mission}</p>
            </Reveal>
            <div aria-hidden className="absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <Reveal variant="zoom" delay={350}>
                <div className="grid size-14 place-items-center rounded-full bg-cream text-brown-ink shadow-xl ring-4 ring-gold">
                  <Arrow className="size-6" />
                </div>
              </Reveal>
            </div>
            <Reveal delay={150} className="rounded-[2rem] bg-cream/5 p-8 ring-1 ring-cream/15 backdrop-blur sm:p-10 lg:mt-10 lg:rotate-1 lg:pl-20">
              <p className="inline-flex rounded-full bg-cream/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-gold">Tomorrow · Our vision</p>
              <p className="mt-5 font-display text-xl font-bold leading-snug sm:text-2xl">{vision}</p>
            </Reveal>
          </div>
          <Reveal delay={200}><p className="mt-10 text-center font-display text-xl italic text-gold-light sm:text-2xl">&ldquo;{site.motto}&rdquo;</p></Reveal>
        </div>
      </section>

      {/* 4 · VALUES */}
      <section id="values" className="scroll-mt-24 bg-gold text-brown-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow className="text-brown-ink">Our core values</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Seven things we hold close.</h2>
            </div>
            <p className="font-semibold text-brown-ink/75">Tap a value to see what it means to us.</p>
          </Reveal>
          <ul className="mt-8 grid items-start gap-3 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.name} delay={i * 70}>
                <details className="group rounded-2xl bg-brown-ink text-cream shadow-sm transition open:shadow-xl">
                  <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-sm font-extrabold text-gold">0{i + 1}</span>
                    <span className="flex-1 font-display text-xl font-extrabold">{v.name}</span>
                    <span aria-hidden className="grid size-8 place-items-center rounded-full bg-gold text-brown-ink transition-transform duration-300 group-open:rotate-45">
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </summary>
                  <p className="px-5 pb-5 pl-[3.25rem] leading-relaxed text-cream/80">{v.text}</p>
                </details>
              </Reveal>
            ))}
            <Reveal as="li" delay={490} className="flex items-center gap-3 rounded-2xl bg-cream px-5 py-4">
              <HeartMark className="size-5 shrink-0 text-gold-deep" />
              <p className="font-semibold leading-snug">Rooted in faith, open to every teenager, whatever their background or beliefs.</p>
            </Reveal>
          </ul>
        </div>
      </section>

      {/* 5 · FAQ */}
      <section id="faq" className="scroll-mt-24 bg-cream text-brown-ink">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:pt-16">
          <Reveal>
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Questions parents and teens ask.</h2>
            <p className="mt-4 text-brown">
              Still wondering about something? <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold text-brown-ink underline decoration-gold decoration-2 underline-offset-4">Ask us on WhatsApp</a>.
            </p>
          </Reveal>
          <ul className="grid gap-3">
            {aboutFaqs.map((f, i) => (
              <Reveal as="li" key={f.q} delay={i * 70}>
                <details className="group rounded-2xl bg-sand/70 ring-1 ring-brown/10 transition open:bg-sand">
                  <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="flex-1 font-display text-lg font-extrabold leading-snug">{f.q}</span>
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-brown-ink text-gold transition-transform duration-300 group-open:rotate-45">
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-brown">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 · MEET THE FOUNDER */}
      <section id="founder" className="scroll-mt-24 bg-cream text-brown-ink">
        <Reveal className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="flex flex-col items-center gap-8 rounded-[2.5rem] bg-sand/70 p-6 ring-1 ring-brown/10 sm:flex-row sm:p-8">
            <div className="relative size-28 shrink-0 overflow-hidden rounded-full ring-4 ring-gold">
              <Image src={founder.photo} alt={`${founder.name}, founder of Hearts by Charming`} fill sizes="160px" className="object-cover object-top" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <Eyebrow>Meet the founder</Eyebrow>
              <p className="mt-3 font-display text-3xl font-extrabold tracking-tight">
                {founder.name} <span className="text-gold-deep">&ldquo;{founder.known}&rdquo;</span>
              </p>
              <p className="mt-2 max-w-2xl text-brown">
                {founder.role}. Passing love and wisdom from the heart to the next generation, with a team of mentors, volunteers and facilitators.
              </p>
            </div>
            <Button href="/about/team" variant="dark">Meet the team <Arrow /></Button>
          </div>
          <div className="mt-4 flex flex-col items-center justify-between gap-4 rounded-[2rem] bg-brown-ink px-6 py-5 text-cream sm:flex-row sm:px-8">
            <p className="text-center font-display text-lg font-bold sm:text-left">
              Church, school or business? <span className="text-gold">Let&rsquo;s reach more teenagers together.</span>
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/get-involved/partner" className="!px-5 !py-3">Partner with us <Arrow /></Button>
              <DownloadProfile tone="dark" small />
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7 · CTA */}
      <CtaBand title={<>Help us write <span className="text-cream">the next chapter.</span></>} />
    </>
  );
}

const jumpLinks = [
  ["Our story", "story"],
  ["Mission & vision", "mission"],
  ["Values", "values"],
  ["FAQ", "faq"],
  ["Founder", "founder"],
] as const;

function DownloadProfile({ tone, small = false }: { tone: "dark"; small?: boolean }) {
  return (
    <a
      href="/hearts-by-charming-profile.pdf"
      download
      className={`group inline-flex items-center gap-2 rounded-full font-bold ring-1 ring-cream/25 transition hover:-translate-y-0.5 hover:bg-cream/10 ${tone === "dark" ? "text-cream" : ""} ${small ? "px-5 py-3" : "px-7 py-4"}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-4 transition group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>
      Download our profile <span className="text-xs font-semibold opacity-60">PDF</span>
    </a>
  );
}
