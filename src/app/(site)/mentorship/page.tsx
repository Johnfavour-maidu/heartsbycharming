import type { Metadata } from "next";
import Image from "next/image";
import { mentorshipSteps, site } from "@/content/site";
import { mentorshipTopics } from "@/content/involve";
import { Arrow, HeartMark } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { MentorshipForm } from "@/components/forms/SiteForms";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Mentorship",
  description: "Book a mentorship session with a trusted Hearts by Charming mentor — safe, supervised and built around you.",
};

const safeguards = [
  "Every mentor is screened, trained and agrees to our safeguarding policy.",
  "Parents or guardians give consent for teens under 18 and are kept informed.",
  "Sessions are approved by our team before they happen — never arranged privately.",
  "Online sessions take place on approved platforms; in-person sessions in safe, public settings.",
  "Mentors never receive a teen's contact details until a session is approved.",
];

export default function MentorshipPage() {
  return (
    <>
      <PageHero
        eyebrow="1-on-1 mentorship"
        title={<>Got questions about life? <span className="text-gold">Talk to a mentor.</span></>}
        intro={<p>Our trusted mentors make time for the questions teenagers carry — about identity, school, friendships, faith and the future. Safe, supervised, and built around you.</p>}
        image="/images/banners/tif25-42.webp"
        imageAlt="A mentor speaking with teenagers"
      >
        <Button href="#book">Book a session <Arrow /></Button>
        <Button href="/get-involved/mentor" variant="ghost">Become a mentor</Button>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal><Eyebrow>How it works</Eyebrow></Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {mentorshipSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className={`rounded-[2rem] p-8 ${["bg-gold", "bg-sand", "bg-brown-ink text-cream"][i]}`}>
              <span className={`flex size-12 items-center justify-center rounded-full font-display text-xl font-extrabold ${i === 2 ? "bg-gold text-brown-ink" : "bg-brown-ink text-cream"}`}>{i + 1}</span>
              <h2 className="mt-8 font-display text-2xl font-extrabold">{s.title}</h2>
              <p className={`mt-2 leading-relaxed ${i === 2 ? "text-cream/75" : "text-brown-ink/75"}`}>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-brown-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">What can we <span className="text-gold">talk about?</span></h2>
            <p className="mt-4 text-lg text-cream/70">Anything that matters to you. Here are some of the topics teenagers bring:</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {mentorshipTopics.map((t, i) => <Reveal as="li" variant="zoom" delay={i * 50} key={t} className="rounded-full bg-cream/10 px-4 py-2.5 font-semibold">{t}</Reveal>)}
            </ul>
          </Reveal>
          <Reveal variant="tilt" delay={150} className="rounded-[2rem] bg-cream p-8 text-brown-ink sm:p-10">
            <div className="flex items-center gap-3"><HeartMark className="size-7 text-gold" /><h2 className="font-display text-2xl font-extrabold">Safe by design</h2></div>
            <ul className="mt-6 space-y-4">
              {safeguards.map((s) => (
                <li key={s} className="flex gap-3 leading-relaxed text-brown"><span className="mt-2 size-2 shrink-0 rounded-full bg-gold" />{s}</li>
              ))}
            </ul>
            <a href="/safeguarding" className="mt-6 inline-flex items-center gap-2 font-bold hover:text-gold">Read our safeguarding policy <Arrow /></a>
          </Reveal>
        </div>
      </section>

      <section id="book" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>Book a session</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Request your mentorship session.</h2>
            <p className="mt-4 text-lg text-brown">Fill in the form and our team will contact your parent or guardian to confirm a time and match you with a mentor.</p>
            <div className="relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-[2rem] lg:block">
              <Image src="/images/banners/tif25-117.webp" alt="A teen sharing with the group" fill sizes="35vw" className="object-cover" />
            </div>
            <p className="mt-6 text-sm text-brown/80">Prefer to chat? <a href={site.contact.whatsappHref} className="font-bold underline">Message us on WhatsApp</a>.</p>
          </Reveal>
          <Reveal variant="zoom" delay={150} className="rounded-[2rem] bg-white p-6 ring-1 ring-brown/10 sm:p-10">
            <MentorshipForm />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
