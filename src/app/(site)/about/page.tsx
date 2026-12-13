import type { Metadata } from "next";
import Image from "next/image";
import { mission, vision, values, site } from "@/content/site";
import { whoWeAre, storyShort, storyMilestones, storyParagraphs, storyTitle } from "@/content/story";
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
      >
        <Button href="#story">Our story <Arrow /></Button>
        <Button href="/about/team" variant="ghost">Meet the team</Button>
      </PageHero>

      {/* 2 · OUR STORY */}
      <section id="story" className="scroll-mt-24 bg-cream text-brown-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal variant="tilt" className="relative mx-auto w-full max-w-md pb-10 pr-10">
              <div className="relative aspect-[4/5] -rotate-2 overflow-hidden rounded-[2rem] shadow-2xl">
                <Image src="/images/banners/tif25-34.webp" alt="Charming hosting Teens in Focus 2025" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover object-top" />
              </div>
              <div className="absolute bottom-0 right-0 aspect-square w-[45%] rotate-3 overflow-hidden rounded-[1.5rem] shadow-xl ring-8 ring-cream">
                <Image src="/images/banners/tif25-158.webp" alt="Participants celebrating with certificates at Teens in Focus 2025" fill sizes="200px" className="object-cover" />
              </div>
            </Reveal>
            <Reveal>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                Born from a burden. <span className="text-gold-deep">Built on love.</span>
              </h2>
              <p className="mt-7 text-lg leading-relaxed text-brown sm:text-xl">{storyShort}</p>
              <ol className="mt-8 flex flex-wrap items-center gap-2" aria-label="Milestones">
                {storyMilestones.map((m, i) => (
                  <li key={m.label} className="flex items-center gap-2">
                    <span title={m.text} className="rounded-full bg-sand px-4 py-2 text-sm font-bold text-brown-ink ring-1 ring-brown/10">
                      <span className="mr-1.5 text-gold-deep">0{i + 1}</span>{m.label}
                    </span>
                    {i < storyMilestones.length - 1 && <span aria-hidden className="text-gold-deep">→</span>}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <StoryToggle>
            <article className="mx-auto mt-16 max-w-3xl border-t border-brown/10 pt-14">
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
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[32rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Eyebrow className="text-gold">What guides us</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            Where we are. <span className="text-gold">Where we&rsquo;re going.</span>
          </h2>
          <div className="relative mt-14 grid gap-6 lg:grid-cols-2 lg:gap-0">
            <Reveal className="relative z-10 rounded-[2rem] bg-gold p-8 text-brown-ink shadow-2xl sm:p-12 lg:-rotate-1 lg:mr-[-2rem]">
              <p className="inline-flex rounded-full bg-brown-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-gold">Today · Our mission</p>
              <p className="mt-6 font-display text-2xl font-bold leading-snug sm:text-3xl">{mission}</p>
            </Reveal>
            <div aria-hidden className="absolute left-1/2 top-1/2 z-20 hidden size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream text-brown-ink shadow-xl ring-4 ring-gold lg:grid">
              <Arrow className="size-6" />
            </div>
            <Reveal delay={150} className="rounded-[2rem] bg-cream/5 p-8 ring-1 ring-cream/15 backdrop-blur sm:p-12 lg:mt-16 lg:rotate-1 lg:pl-20">
              <p className="inline-flex rounded-full bg-cream/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-gold">Tomorrow · Our vision</p>
              <p className="mt-6 font-display text-2xl font-bold leading-snug sm:text-3xl">{vision}</p>
            </Reveal>
          </div>
          <p className="mt-16 text-center font-display text-2xl italic text-gold-light sm:text-3xl">&ldquo;{site.motto}&rdquo;</p>
        </div>
      </section>

      {/* 4 · VALUES */}
      <section id="values" className="scroll-mt-24 bg-gold text-brown-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="text-brown-ink">Our core values</Eyebrow>
              <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Seven things we hold close.</h2>
            </div>
            <p className="max-w-sm font-semibold text-brown-ink/75">
              <span className="hidden [@media(hover:hover)]:inline">Hover over a value to see what it means to us.</span>
              <span className="[@media(hover:hover)]:hidden">Rooted in faith. Open to every teenager.</span>
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.name} delay={i * 70} className="group relative min-h-52 overflow-hidden rounded-[2rem] bg-brown-ink p-7 text-cream outline-none transition hover:-translate-y-1 focus-within:-translate-y-1">
                <div tabIndex={0} className="flex h-full flex-col justify-between outline-none">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-sm font-extrabold text-gold">0{i + 1}</span>
                    <HeartMark className="size-6 text-gold transition duration-500 group-hover:scale-125 group-hover:rotate-12" />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-3xl font-extrabold">{v.name}</h3>
                    <p className="mt-2 leading-relaxed text-cream/75 transition-all duration-500 [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:max-h-40 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:max-h-40 [@media(hover:hover)]:group-focus-within:opacity-100">
                      {v.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
            <li className="flex min-h-52 flex-col justify-end rounded-[2rem] bg-cream p-7">
              <p className="font-display text-2xl font-extrabold leading-tight">Rooted in faith. Open to every teenager.</p>
              <p className="mt-2 text-brown">We are a Christian organisation, and we welcome every teenager regardless of background or beliefs.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* 5 · MEET THE FOUNDER */}
      <section className="bg-cream text-brown-ink">
        <Reveal className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="flex flex-col items-center gap-8 rounded-[2.5rem] bg-sand/70 p-6 ring-1 ring-brown/10 sm:flex-row sm:p-8">
            <div className="relative size-36 shrink-0 overflow-hidden rounded-full ring-4 ring-gold sm:size-40">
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
        </Reveal>
      </section>

      {/* 6 · CTA */}
      <CtaBand title={<>Help us write <span className="text-cream">the next chapter.</span></>} />
    </>
  );
}
