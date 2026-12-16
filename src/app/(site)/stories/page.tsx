import type { Metadata } from "next";
import { tif2025 } from "@/content/site";
import { getSettings } from "@/lib/settings";
import { Arrow, HeartMark, Quote } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero, SampleTag } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";
import { StoryForm } from "@/components/forms/SiteForms";

export const metadata: Metadata = {
  title: "Stories & testimonials",
  description: "Hear from the teenagers, supporters and partners of Hearts by Charming.",
};

const tones = ["bg-gold text-brown-ink", "bg-sand text-brown-ink", "bg-brown text-cream"];

export default async function StoriesPage() {
  const { teenTestimonials, supporterTestimonials } = await getSettings();
  return (
    <>
      <PageHero slim eyebrow="Stories" title={<>Real talk from <span className="text-gold">real people.</span></>} intro={<p>Teenagers, parents, volunteers and supporters — these are the voices behind Hearts by Charming.</p>}>
        <Button href="/gallery">View the gallery <Arrow /></Button>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
        <Reveal><Eyebrow>Voices of teenagers</Eyebrow></Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {teenTestimonials.map((t, i) => (
            <Reveal variant="tilt" delay={i * 130} key={t.quote} className="h-full">
            <figure className={`flex h-full flex-col rounded-[2rem] p-6 shadow-xl sm:p-7 ${tones[i]} ${["-rotate-1", "rotate-1", "-rotate-1"][i]}`}>
              <div className="flex items-center justify-between"><Quote className="size-9 opacity-80" />{t.sample && <SampleTag dark={i === 2} />}</div>
              <blockquote className="mt-4 flex-1 font-display text-xl font-bold leading-snug">{t.quote}</blockquote>
              <figcaption className="mt-4 text-sm font-semibold opacity-75">{t.who} · {t.context}</figcaption>
            </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-brown-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
          <Reveal>
          <Eyebrow className="text-gold">Our supporters & partners</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">The hearts behind the work.</h2>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {supporterTestimonials.map((t, i) => (
              <Reveal as="figure" delay={i * 130} key={t.quote} className="rounded-[2rem] border-2 border-gold/60 p-8">
                <div className="flex items-center justify-between"><Quote className="size-9 text-gold" />{t.sample && <SampleTag dark />}</div>
                <blockquote className="mt-5 font-display text-2xl font-bold leading-snug">{t.quote}</blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-gold-light">{t.who}</figcaption>
              </Reveal>
            ))}
          </div>
          <Reveal variant="zoom" className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[2rem] bg-cream/5 px-4 sm:px-8 py-5 ring-1 ring-cream/10">
            <span className="text-sm font-semibold text-cream/60">Partners of Teens in Focus 2025</span>
            <div className="flex flex-nowrap items-center gap-3 whitespace-nowrap font-display text-[clamp(0.875rem,4.4vw,1.125rem)] font-extrabold sm:gap-6 sm:text-xl">
              {tif2025.partners.map((name) => <span key={name}>{name}</span>)}
            </div>
          </Reveal>
          <p className="mt-6 text-cream/70">Have a story to share? <a className="font-bold text-gold-light underline underline-offset-4" href="#share">We&rsquo;d love to hear it.</a></p>
        </div>
      </section>

      {/* SHARE YOUR STORY */}
      <section id="share" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-12 sm:px-8 lg:py-14">
        <Reveal variant="zoom" className="grid gap-8 rounded-[2.5rem] bg-brown-deep p-6 text-cream sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow className="text-gold">Share your story</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Has Hearts by Charming made a difference to you?</h2>
            <p className="mt-4 text-lg text-cream/75">
              Whether you&rsquo;re a teen, a parent, a volunteer, a mentor or a partner, your story could encourage someone else to take the first step.
            </p>
            <ul className="mt-6 space-y-2.5 text-cream/80">
              <li className="flex gap-2"><HeartMark className="mt-1 size-4 shrink-0 text-gold" />We read every story, and may contact you before sharing it.</li>
              <li className="flex gap-2"><HeartMark className="mt-1 size-4 shrink-0 text-gold" />You choose how you&rsquo;re credited, or stay anonymous.</li>
              <li className="flex gap-2"><HeartMark className="mt-1 size-4 shrink-0 text-gold" />Teens need a parent or guardian&rsquo;s OK before we publish.</li>
            </ul>
          </div>
          <div><StoryForm /></div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
