import {website} from "@/lib/website";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tif2025, galleryPicks } from "@/content/site";
import { programmes } from "../catalogue";
import { getSettings } from "@/lib/settings";
import { Arrow } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";
import { VideoCard } from "@/components/site/VideoCard";
import { tifHighlight } from "@/content/videos";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programmes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const {programmes,galleryPicks,tif2025}=await website("programmes");
  const p = programmes.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.summary } : {};
}

const ctas: Record<string, { label: string; href: string }> = {
  "teens-in-focus": { label: "Partner on Teens in Focus 2027", href: "/get-involved/partner" },
  webinars: { label: "Join the teen community", href: "/get-involved#join" },
  "boot-camps": { label: "Join the teen community", href: "/get-involved#join" },
  scholarships: { label: "Give towards scholarships", href: "/donate" },
  skills: { label: "Volunteer your skills", href: "/get-involved#volunteer" },
  "school-outreach": { label: "Invite us to your school", href: "/get-involved/partner" },
  "community-service": { label: "Volunteer with us", href: "/get-involved#volunteer" },
};

export default async function ProgrammePage({ params }: PageProps<"/programmes/[slug]">) {
  const { slug } = await params;
  const {programmes,galleryPicks,tif2025}=await website("programmes");
  const p = programmes.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = programmes.filter((x) => x.slug !== slug).slice(0, 3);
  const cta = p.link ? {href:p.link,label:p.action} : ctas[p.slug] || {href:"/contact",label:"Contact us"};
  const isTif = p.slug === "teens-in-focus";
  const { event } = await getSettings();

  return (
    <>
      <PageHero eyebrow={isTif ? `Flagship · ${p.tag}` : p.tag} title={p.name} intro={<p>{p.summary}</p>} image={p.image} imageAlt="">
        <Button href={cta.href}>{cta.label} <Arrow /></Button>
        <Button href="/programmes" variant="ghost">All programmes</Button>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <Eyebrow>About this programme</Eyebrow>
          <p className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl">{p.body}</p>
        </Reveal>
        <aside className="space-y-4">
          <Reveal variant="tilt" delay={150} className="rounded-[2rem] bg-brown-ink p-8 text-cream">
            <p className="font-display text-xl font-extrabold">Who it&rsquo;s for</p>
            <p className="mt-2 text-cream/75">Teenagers aged 13–18. A parent or guardian is always kept informed.</p>
          </Reveal>
          <Reveal variant="tilt" delay={280} className="rounded-[2rem] bg-sand p-8">
            <p className="font-display text-xl font-extrabold">Want to help?</p>
            <p className="mt-2 text-brown">Partners, volunteers and donors make this programme possible.</p>
            <Button href="/get-involved" variant="dark" className="mt-4">Ways to get involved <Arrow /></Button>
          </Reveal>
        </aside>
      </section>

      {isTif && (
        <section className="bg-brown-ink text-cream">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <Reveal className="grid gap-10 lg:grid-cols-2 lg:items-end">
              <div>
                <Eyebrow className="text-gold">Teens in Focus 2025 · {tif2025.edition}</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">&ldquo;{tif2025.theme}&rdquo;</h2>
              </div>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-cream/5 p-5 ring-1 ring-cream/10"><dt className="text-cream/60">Date</dt><dd className="mt-1 font-display text-lg font-bold">{tif2025.date}</dd></div>
                <div className="rounded-2xl bg-cream/5 p-5 ring-1 ring-cream/10"><dt className="text-cream/60">Venue</dt><dd className="mt-1 font-display text-lg font-bold">{tif2025.venue}</dd></div>
                <div className="col-span-2 rounded-2xl bg-cream/5 p-5 ring-1 ring-cream/10"><dt className="text-cream/60">Strategic partners</dt><dd className="mt-1 font-display text-lg font-bold">{tif2025.partners.join(" · ")}</dd></div>
              </dl>
            </Reveal>
            <Reveal variant="zoom" className="mx-auto mt-12 max-w-4xl"><VideoCard video={tifHighlight} dark /></Reveal>
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {galleryPicks.slice(0, 8).map((g, i) => (
                <Reveal variant="zoom" delay={(i % 4) * 90} key={g.src} className="relative aspect-square overflow-hidden rounded-3xl">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
                </Reveal>
              ))}
            </div>
            <Reveal variant="zoom" className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-gold p-8 text-brown-ink">
              <div>
                <p className="font-display text-3xl font-extrabold">{event.name}</p>
                <p className="font-semibold text-brown-ink/75">{event.date} · {event.venue}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/blog/teens-in-focus-2025-recap" variant="dark">Read the 2025 recap <Arrow /></Button>
                <Button href="/gallery" variant="cream">View gallery</Button>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal><h2 className="font-display text-4xl font-extrabold tracking-tight">More programmes</h2></Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 120} className="h-full">
            <Link href={`/programmes/${o.slug}`} className="group relative isolate flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-[2rem] p-7 text-cream">
              <Image unoptimized={o.image.startsWith("https://")} src={o.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brown-ink via-brown-ink/55 to-transparent" />
              <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brown-ink">{o.tag}</span>
              <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight">{o.name}</h3>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}

