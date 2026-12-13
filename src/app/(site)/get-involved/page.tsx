import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pathways } from "@/content/involve";
import { Arrow, HeartMark } from "@/components/Icons";
import { PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Get involved",
  description: "Volunteer, partner, mentor, give or join as a teen — find your place in the Hearts by Charming story.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero eyebrow="Get involved" title={<>Find your place in <span className="text-gold">the story.</span></>} intro={<p>There are many ways to help teenagers discover their identity and purpose. Choose the one that fits you.</p>} />
      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-24 sm:px-8 md:grid-cols-2">
        {pathways.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 120} className="h-full">
          <Link href={`/get-involved/${p.slug}`} className="group relative isolate flex h-full min-h-96 flex-col justify-end overflow-hidden rounded-[2rem] p-8 text-cream">
            <Image src={p.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brown-ink via-brown-ink/60 to-transparent" />
            <h2 className="font-display text-4xl font-extrabold">{p.title}</h2>
            <p className="mt-2 max-w-md text-cream/80">{p.short}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold text-gold-light">Find out more <Arrow /></span>
          </Link>
          </Reveal>
        ))}
        <Reveal variant="zoom" className="md:col-span-2">
        <Link href="/donate" className="flex min-h-72 flex-col justify-between rounded-[2rem] bg-gold p-8 text-brown-ink transition hover:-translate-y-1 md:col-span-2">
          <HeartMark className="size-10" />
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-4xl font-extrabold">Donate</h2>
              <p className="mt-2 max-w-lg font-medium text-brown-ink/80">Fund mentorship, learning resources and scholarships for teenagers.</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brown-ink px-7 py-4 font-bold text-cream">Give today <Arrow /></span>
          </div>
        </Link>
        </Reveal>
      </section>
    </>
  );
}
