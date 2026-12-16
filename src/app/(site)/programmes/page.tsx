import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { programmes, guides, type Guide } from "./catalogue";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/content/involve";
import { Arrow } from "@/components/Icons";
import { Button, Eyebrow } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Explore seven opportunities for teenagers, from Teens in Focus and practical skills training to education support and community service.",
};

function SymbolMark({ guide }: { guide: Guide }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d={guide.icon} />
    </svg>
  );
}

const moreQuestions = [
  { q: "How do I register for a programme?", a: <>Start by <Link className="underline" href="/get-involved#join">joining the teen community</Link>. For a specific event, ask our team about dates, venues and registration.</> },
  { q: "Can I participate from home?", a: "Yes. Our webinars and community conversations take place online. Contact us for the next session and joining details." },
  { q: "How can I apply for educational support?", a: <>Read about <Link className="underline" href="/programmes/scholarships">educational support</Link>, then contact us to check availability, eligibility and application dates.</> },
  { q: "How do you keep teenagers safe?", a: <>Our <Link className="underline" href="/safeguarding">safeguarding page</Link> explains how we protect teenagers and how to raise a concern.</> },
  { q: "Can I help fund a teenager’s education?", a: <>Yes. You can <Link className="underline" href="/donate">give towards scholarships and learning resources</Link> or speak with our team about sponsorship.</> },
];

const pathways = [
  ["Teenagers & parents", "Find out how to take part in our activities.", "Join the teen community", "/get-involved#join"],
  ["Schools", "Tell us what your students need and discuss a visit.", "Invite us to your school", "/get-involved/partner"],
  ["Supporters", "Help more teenagers access training and education.", "Partner with us", "/get-involved/partner"],
];

export default function ProgrammesPage() {
  const questions = [...faqs, ...moreQuestions].map(({ q, a }) => (
    <details key={q} className="group border-b border-brown/20">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold">
        {q}<span aria-hidden="true" className="text-2xl group-open:rotate-45">+</span>
      </summary>
      <p className="max-w-2xl pb-5 leading-relaxed text-brown">{a}</p>
    </details>
  ));

  return (
    <>
      <header className="overflow-hidden bg-brown-ink text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:py-20">
          <div className="anim-rise">
            <Eyebrow className="text-gold-light">Our programmes</Eyebrow>
            <h1 className="mt-5 font-display text-[clamp(2.0625rem,9.5vw,3rem)] sm:text-[clamp(2rem,5vw,4rem)] leading-[1.05] font-extrabold tracking-tight">
              Shaping futures. <span className="block text-gold">Transforming lives.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/85">Discover your strengths, learn practical skills and meet people who believe in your future. Explore seven ways to get involved with Hearts by Charming.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#explore">Explore programmes <span aria-hidden="true">↓</span></Button>
              <Button href="/get-involved/partner" variant="ghost">Partner with us <Arrow /></Button>
            </div>
          </div>
          <div className="anim-drop relative mx-3 aspect-[4/3]">
            <div className="absolute inset-0 rotate-3 rounded-[3rem] border-2 border-gold" />
            <Image src="/images/banners/tif25-39.webp" alt="A teenager speaking at Teens in Focus 2025" fill sizes="(min-width:1024px) 45vw, 95vw" loading="eager" className="rounded-[3rem] object-cover" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <nav id="explore" aria-label="Programme shortcuts" className="scroll-mt-28">
          <h2 className="font-display text-3xl font-extrabold">Explore our programmes</h2>
          <div className="mt-6 hidden gap-2 md:grid md:grid-cols-4 lg:grid-cols-7">
            {programmes.map(({ slug }) => (
              <a key={slug} href={"#" + slug} className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-gold/40 bg-sand/70 px-2 py-4 text-center text-sm font-bold hover:bg-gold hover:text-brown-ink">
                <SymbolMark guide={guides[slug]} />{guides[slug].label}
              </a>
            ))}
          </div>
        </nav>
        <section aria-label="All programmes" className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((p, i) => {
            const guide = guides[p.slug];
            const first = p.slug === "teens-in-focus";
            return (
              <Reveal key={p.slug} delay={(i % 3) * 80} className={first ? "col-span-full" : ""}>
              <Link id={p.slug} href={"/programmes/" + p.slug}
                className={`group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl bg-sand/70 shadow-sm ring-1 ring-brown/10 transition hover:shadow-lg hover:ring-gold target:ring-2 target:ring-gold ${first ? "md:grid md:grid-cols-2" : ""}`}>
                <div className={`relative overflow-hidden ${first ? "min-h-60" : "aspect-[16/9]"}`}>
                  <Image unoptimized={p.image.startsWith("https://")} src={p.image} alt="" fill sizes={first ? "(min-width:768px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"} className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                </div>
                <div className={first ? "flex flex-col items-start justify-center p-7 lg:p-12" : "flex flex-1 flex-col items-start p-6"}>
                  <span className="rounded-full bg-gold text-brown-ink px-3 py-1 text-xs font-bold tracking-wide uppercase">{first ? "Annual conference · 2027 coming soon" : p.tag}</span>
                  <h3 className={`mt-4 font-display font-extrabold tracking-tight ${first ? "text-4xl" : "text-2xl"}`}>{p.name}</h3>
                  <p className="mt-3 mb-6 leading-relaxed text-brown">{guide.copy}</p>
                  <span className="mt-auto inline-flex items-center gap-2 rounded-full bg-brown-ink px-5 py-3 text-sm font-bold text-cream group-hover:bg-gold group-hover:text-brown-ink group-focus-visible:bg-gold group-focus-visible:text-brown-ink">{guide.action} <Arrow /></span>
                </div>
              </Link>
              </Reveal>
            );
          })}
        </section>
      </div>

      <section className="mx-auto max-w-4xl px-5 pt-6 pb-20 sm:px-8">
        <Reveal><h2 className="mb-6 font-display text-3xl font-extrabold sm:text-4xl">Frequently asked questions</h2></Reveal>
        {questions.slice(0, 4)}
        {questions.length > 4 && (
          <details className="group/more relative mb-20">
            <summary className="absolute top-full left-0 mt-6 inline-flex cursor-pointer list-none whitespace-nowrap rounded-full bg-gold px-7 py-4 font-bold text-brown-ink hover:bg-gold-light [&::-webkit-details-marker]:hidden">
              <span className="group-open/more:hidden">Load more</span>
              <span className="hidden group-open/more:inline">Show fewer</span>
            </summary>
            {questions.slice(4)}
          </details>
        )}
        <p className="mt-6">Still have questions? <Link className="font-bold underline" href="/contact">Contact our team</Link>.</p>
      </section>

      <section className="bg-brown-ink px-5 py-16 text-cream sm:px-8">
        <h2 className="text-center font-display text-4xl font-extrabold">There’s a place for <span className="text-gold">you here.</span></h2>
        <div className="mx-auto mt-9 grid max-w-6xl gap-5 md:grid-cols-3">
          {pathways.map(([title, copy, action, href]) => (
            <Link key={title} href={href} className="flex flex-col rounded-3xl border border-cream/20 bg-cream/5 p-7 hover:bg-cream/10">
              <h3 className="font-display text-2xl font-bold">{title}</h3>
              <p className="mt-2 mb-6 text-cream/85">{copy}</p>
              <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-brown-ink transition hover:-translate-y-0.5 hover:bg-gold-light">{action} <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
