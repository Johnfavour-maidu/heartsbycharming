import type { Metadata } from "next";
import { tif2025 } from "@/content/site";
import { getSettings } from "@/lib/settings";
import { posts } from "@/content/blog";
import Link from "next/link";
import Image from "next/image";
import { Arrow, Quote } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero, SampleTag } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Stories & testimonials",
  description: "Hear from the teenagers, supporters and partners of Hearts by Charming.",
};

const tones = ["bg-gold text-brown-ink", "bg-sand text-brown-ink", "bg-brown text-cream"];

export default async function StoriesPage() {
  const { teenTestimonials, supporterTestimonials } = await getSettings();
  return (
    <>
      <PageHero eyebrow="Stories" title={<>Real talk from <span className="text-gold">real people.</span></>} intro={<p>Teenagers, parents, volunteers and supporters — these are the voices behind Hearts by Charming.</p>}>
        <Button href="/gallery">View the gallery <Arrow /></Button>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal><Eyebrow>Voices of teenagers</Eyebrow></Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {teenTestimonials.map((t, i) => (
            <Reveal variant="tilt" delay={i * 130} key={t.quote} className="h-full">
            <figure className={`flex h-full flex-col rounded-[2rem] p-8 shadow-xl ${tones[i]} ${["-rotate-1", "rotate-1", "-rotate-1"][i]}`}>
              <div className="flex items-center justify-between"><Quote className="size-9 opacity-80" />{t.sample && <SampleTag dark={i === 2} />}</div>
              <blockquote className="mt-5 flex-1 font-display text-xl font-bold leading-snug">{t.quote}</blockquote>
              <figcaption className="mt-6 text-sm font-semibold opacity-75">{t.who} · {t.context}</figcaption>
            </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-brown-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Reveal>
          <Eyebrow className="text-gold">Our supporters & partners</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">The hearts behind the work.</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {supporterTestimonials.map((t, i) => (
              <Reveal as="figure" delay={i * 130} key={t.quote} className="rounded-[2rem] border-2 border-gold/60 p-8">
                <div className="flex items-center justify-between"><Quote className="size-9 text-gold" />{t.sample && <SampleTag dark />}</div>
                <blockquote className="mt-5 font-display text-2xl font-bold leading-snug">{t.quote}</blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-gold-light">{t.who}</figcaption>
              </Reveal>
            ))}
          </div>
          <Reveal variant="zoom" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[2rem] bg-cream/5 px-8 py-5 ring-1 ring-cream/10">
            <span className="text-sm font-semibold text-cream/60">Partners of Teens in Focus 2025</span>
            {tif2025.partners.map((p) => <span key={p} className="font-display text-xl font-extrabold">{p}</span>)}
          </Reveal>
          <p className="mt-10 text-cream/70">Have a story to share? <a className="font-bold text-gold-light underline underline-offset-4" href="/contact">We&rsquo;d love to hear it.</a></p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-extrabold tracking-tight">From the blog</h2>
          <Button href="/blog" variant="dark">All posts <Arrow /></Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120} className="h-full">
            <Link href={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-[2rem] bg-white ring-1 ring-brown/10">
              <div className="relative aspect-[16/9]"><Image src={p.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="p-7"><p className="text-xs font-extrabold uppercase tracking-wider text-gold">{p.tag}</p><h3 className="mt-2 font-display text-2xl font-extrabold group-hover:text-gold">{p.title}</h3></div>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
