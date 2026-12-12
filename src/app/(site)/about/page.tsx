import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { mission, vision, values, site } from "@/content/site";
import { whoWeAre } from "@/content/story";
import { founder, team } from "@/content/team";
import { Arrow } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "About us",
  description: "Hearts by Charming is a Christian, teen-focused organisation mentoring teenagers to discover their identity, potential and purpose.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Who we <span className="text-gold">are.</span></>}
        intro={<p>{whoWeAre[0]}</p>}
        image="/images/banners/tif25-160.webp"
        imageAlt="The Hearts by Charming team at Teens in Focus 2025"
      >
        <Button href="/about/story">Read our story <Arrow /></Button>
        <Button href="/about/team" variant="ghost">Meet the team</Button>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Our heart</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Every teenager deserves guidance, love and support.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-brown">
          {whoWeAre.slice(1).map((p) => <p key={p}>{p}</p>)}
          <p>
            We are a <strong className="text-brown-ink">Christian, faith-based</strong> organisation. Our faith shapes how we love,
            serve and mentor — and every teenager is welcome, whatever their background.
          </p>
        </div>
      </section>

      <section className="bg-brown-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:px-8 md:grid-cols-2">
          <div className="rounded-[2rem] bg-gold p-8 text-brown-ink sm:p-10">
            <Eyebrow className="text-brown-ink">Our mission</Eyebrow>
            <p className="mt-4 font-display text-2xl font-bold leading-snug">{mission}</p>
          </div>
          <div className="rounded-[2rem] bg-cream/5 p-8 ring-1 ring-cream/10 sm:p-10">
            <Eyebrow className="text-gold">Our vision</Eyebrow>
            <p className="mt-4 font-display text-2xl font-bold leading-snug">{vision}</p>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <ul className="flex flex-wrap gap-2">
              {values.map((v) => <li key={v.name} className="rounded-full bg-cream/10 px-5 py-2.5 font-display font-bold">{v.name}</li>)}
            </ul>
            <Button href="/about/mission" variant="ghost">Our values in full <Arrow /></Button>
          </div>
          <p className="mt-10 font-display text-xl italic text-gold-light">&ldquo;{site.motto}&rdquo;</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>The people</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Led by people who care.</h2>
          </div>
          <Button href="/about/team" variant="dark">Meet the whole team <Arrow /></Button>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[{ name: founder.name, role: founder.role, photo: founder.photo }, ...team.slice(0, 3)].map((m) => (
            <Link key={m.name} href="/about/team" className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sand">
                <Image src={m.photo} alt={m.name} fill sizes="(min-width:640px) 25vw, 50vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
              </div>
              <p className="mt-3 font-display text-lg font-extrabold leading-tight">{m.name}</p>
              <p className="text-sm text-brown">{m.role}</p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
