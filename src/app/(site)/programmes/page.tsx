import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { programmes } from "@/content/site";
import { faqs } from "@/content/involve";
import { Arrow } from "@/components/Icons";
import { Button, Eyebrow } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Explore seven opportunities for teenagers, from Teens in Focus and practical skills training to education support and community service.",
};

type Guide = { label: string; icon: string; copy: string; action: string; photo?: string };
const guides: Record<string, Guide> = {
  "teens-in-focus": {
    label: "Teens in Focus", icon: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0Z M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8",
    copy: "Meet other teenagers, hear from role models and try practical workshops that help you discover your strengths and make decisions about your future.",
    action: "Explore the conference",
  },
  webinars: {
    label: "Webinars", icon: "M4 17V5h16v12M2 19h20M9 9h6m-6 3h3",
    copy: "Bring your questions about friendships, self-esteem, well-being and careers to an online conversation with other young people.",
    action: "Explore online sessions",
    photo: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=960&q=80",
  },
  "boot-camps": {
    label: "Boot camps", icon: "M10 3 22 21H2L14 3M8 21l4-7 4 7",
    copy: "Take on team challenges, practise leading a group and build the confidence to keep going when a task gets tough.",
    action: "Discover boot camps",
    photo: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=960&q=80",
  },
  scholarships: {
    label: "Scholarships", icon: "M2 9l10-5 10 5-10 5Z M6 11v6q6 5 12 0v-6M22 9v8",
    copy: "Find out how scholarships, exam support and learning materials can help you stay in school when costs get in the way.",
    action: "Explore education support",
    photo: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=960&q=80",
  },
  skills: {
    label: "Skills training", icon: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4M12 17v-6",
    copy: "Try creative projects, develop digital skills and learn how to communicate your ideas or turn one into a small business.",
    action: "Explore skills training",
    photo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=960&q=80",
  },
  "school-outreach": {
    label: "School outreach", icon: "M2 10 12 3l10 7M4 9v12h16V9M10 21v-7h4v7M12 9v1",
    copy: "Bring mentors and facilitators into your school for conversations about confidence, learning and the choices students face every day.",
    action: "Plan a school visit",
    // Illustrative photo by Joseph McKee, DVIDS 767851, Ali Sabieh, Djibouti.
    photo: "https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/1210/767851/1000w_q95.jpg",
  },
  "community-service": {
    label: "Community service", icon: "M12 14 5 8a4 4 0 0 1 7-4 4 4 0 0 1 7 4ZM2 16h4l4 2h5q2 0 2 2H9M17 19l5-4M2 21l5 1h9l6-6",
    copy: "Volunteer alongside other teenagers, listen to the needs of your community and work together on projects that help people around you.",
    action: "Explore volunteering",
    photo: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=960&q=80",
  },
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
          <div>
            <Eyebrow className="text-gold-light">Our programmes</Eyebrow>
            <h1 className="mt-5 font-display text-[clamp(2rem,5vw,4rem)] leading-[1.05] font-extrabold tracking-tight">
              Creating opportunities. <span className="block text-gold">Transforming lives.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/85">Discover your strengths, learn practical skills and meet people who believe in your future. Explore seven ways to get involved with Hearts by Charming.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#explore">Explore programmes <span aria-hidden="true">↓</span></Button>
              <Button href="/get-involved/partner" variant="ghost">Partner with us <Arrow /></Button>
            </div>
          </div>
          <div className="relative mx-3 aspect-[4/3]">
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
              <a key={slug} href={"#" + slug} className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-gold/40 bg-white px-2 py-4 text-center text-sm font-bold hover:bg-gold hover:text-brown-ink">
                <SymbolMark guide={guides[slug]} />{guides[slug].label}
              </a>
            ))}
          </div>
        </nav>
        <section aria-label="All programmes" className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((p) => {
            const guide = guides[p.slug];
            const first = p.slug === "teens-in-focus";
            return (
              <Link key={p.slug} id={p.slug} href={"/programmes/" + p.slug}
                className={`group flex scroll-mt-28 flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-brown/10 transition hover:shadow-lg hover:ring-gold target:ring-2 target:ring-gold ${first ? "col-span-full md:grid md:grid-cols-2" : ""}`}>
                <div className={`relative overflow-hidden ${first ? "min-h-60" : "aspect-[16/9]"}`}>
                  <Image unoptimized={!!guide.photo} src={guide.photo ?? p.image} alt="" fill sizes={first ? "(min-width:768px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"} className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                </div>
                <div className={first ? "flex flex-col items-start justify-center p-7 lg:p-12" : "flex flex-1 flex-col items-start p-6"}>
                  <span className="rounded-full bg-gold text-brown-ink px-3 py-1 text-xs font-bold tracking-wide uppercase">{first ? "Annual conference · 2027 coming soon" : p.tag}</span>
                  <h3 className={`mt-4 font-display font-extrabold tracking-tight ${first ? "text-4xl" : "text-2xl"}`}>{p.name}</h3>
                  <p className="mt-3 mb-6 leading-relaxed text-brown">{guide.copy}</p>
                  <span className="mt-auto inline-flex items-center gap-2 rounded-full bg-brown-ink px-5 py-3 text-sm font-bold text-cream group-hover:bg-gold group-hover:text-brown-ink group-focus-visible:bg-gold group-focus-visible:text-brown-ink">{guide.action} <Arrow /></span>
                </div>
              </Link>
            );
          })}
        </section>
      </div>

      <section className="mx-auto max-w-4xl px-5 pt-6 pb-20 sm:px-8">
        <h2 className="mb-6 font-display text-3xl font-extrabold sm:text-4xl">Frequently asked questions</h2>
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
