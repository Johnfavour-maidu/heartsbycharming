import type { Metadata } from "next";
import Image from "next/image";
import { founder, team } from "@/content/team";
import { Arrow } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Founder & team",
  description: "Meet Ezi Esther Isioma (Charming), founder of Hearts by Charming, and the team serving teenagers with her.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero eyebrow="Founder & team" title={<>The hearts behind <span className="text-gold">Hearts by Charming.</span></>} intro={<p>A team of young professionals and volunteers united by one calling: to walk closely with teenagers as they discover who they are.</p>} />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] -rotate-2 overflow-hidden rounded-[2rem] shadow-2xl">
            <Image src={founder.photo} alt={`${founder.name} (${founder.known})`} fill priority sizes="(min-width:1024px) 30vw, 80vw" className="object-cover object-top" />
          </div>
          <span className="absolute -right-3 top-6 rotate-6 rounded-full bg-gold px-4 py-2 text-sm font-extrabold text-brown-ink shadow-lg">Founder ✦</span>
        </div>
        <div>
          <Eyebrow>{founder.role}</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{founder.name}</h2>
          <p className="mt-1 font-display text-xl font-bold text-gold">&ldquo;{founder.known}&rdquo;</p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-brown">
            {founder.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-8"><Button href="/about#story" variant="dark">Read Charming&rsquo;s story <Arrow /></Button></div>
        </div>
      </section>

      <section className="bg-brown-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <h2 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">Meet the <span className="text-gold">team.</span></h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {team.map((m) => (
              <article key={m.name} className="grid gap-6 rounded-[2rem] bg-cream/5 p-6 ring-1 ring-cream/10 sm:grid-cols-[10rem_1fr]">
                <div className="relative aspect-[4/5] w-40 overflow-hidden rounded-2xl bg-brown sm:w-full">
                  <Image src={m.photo} alt={m.name} fill sizes="160px" className="object-cover object-top" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold">{m.name}</h3>
                  <p className="text-sm font-bold uppercase tracking-wider text-gold-light">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-cream/75">{m.bio}</p>
                </div>
              </article>
            ))}
            <article className="flex flex-col justify-between rounded-[2rem] bg-gold p-8 text-brown-ink">
              <h3 className="font-display text-3xl font-extrabold leading-tight">Want to serve with us?</h3>
              <p className="mt-2 font-medium text-brown-ink/80">We are always looking for volunteers and mentors with a heart for teenagers.</p>
              <div className="mt-6"><Button href="/get-involved/volunteer" variant="dark">Volunteer with us <Arrow /></Button></div>
            </article>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
