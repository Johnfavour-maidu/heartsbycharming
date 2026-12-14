import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { programmes } from "@/content/site";
import { Arrow } from "@/components/Icons";
import { CtaBand, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Seven programmes that support teenagers' holistic development — from Teens in Focus to school outreach and scholarships.",
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Programmes & activities"
        title={<>Seven ways we walk <span className="text-gold">with teenagers.</span></>}
        intro={<p>Hearts by Charming engages teenagers through inspiring, educational and practical programmes that support their holistic development — learning, personal growth, mentorship, leadership, skills and community engagement.</p>}
      />
      <section className="mx-auto max-w-7xl space-y-6 px-5 py-24 sm:px-8">
        {programmes.map((p, i) => (
          <Reveal key={p.slug} variant={i % 2 ? "up" : "tilt"}>
          <Link href={`/programmes/${p.slug}`} className={`group grid overflow-hidden rounded-[2rem] ring-1 ring-brown/10 transition hover:-translate-y-1 hover:shadow-2xl lg:grid-cols-2 ${i % 2 ? "bg-white" : "bg-sand/70"}`}>
            <div className={`relative min-h-64 ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={p.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute left-5 top-5 font-display text-6xl font-extrabold text-cream drop-shadow-lg">0{i + 1}</span>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brown-ink">{i === 0 ? `Flagship · ${p.tag}` : p.tag}</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{p.name}</h2>
              <p className="mt-3 text-lg leading-relaxed text-brown">{p.summary}</p>
              <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brown-ink px-6 py-3 font-bold text-cream transition group-hover:-translate-y-0.5 group-hover:bg-gold group-hover:text-brown-ink">Learn more <Arrow /></span>
            </div>
          </Link>
          </Reveal>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
