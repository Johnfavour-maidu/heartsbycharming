import type { Metadata } from "next";
import Image from "next/image";
import { mentorshipSteps, site } from "@/content/site";
import { mentorshipTopics } from "@/content/involve";
import { Arrow, HeartMark } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";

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
        <Eyebrow>How it works</Eyebrow>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {mentorshipSteps.map((s, i) => (
            <div key={s.title} className={`rounded-[2rem] p-8 ${["bg-gold", "bg-sand", "bg-brown-ink text-cream"][i]}`}>
              <span className={`flex size-12 items-center justify-center rounded-full font-display text-xl font-extrabold ${i === 2 ? "bg-gold text-brown-ink" : "bg-brown-ink text-cream"}`}>{i + 1}</span>
              <h2 className="mt-8 font-display text-2xl font-extrabold">{s.title}</h2>
              <p className={`mt-2 leading-relaxed ${i === 2 ? "text-cream/75" : "text-brown-ink/75"}`}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brown-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">What can we <span className="text-gold">talk about?</span></h2>
            <p className="mt-4 text-lg text-cream/70">Anything that matters to you. Here are some of the topics teenagers bring:</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {mentorshipTopics.map((t) => <li key={t} className="rounded-full bg-cream/10 px-4 py-2.5 font-semibold">{t}</li>)}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-cream p-8 text-brown-ink sm:p-10">
            <div className="flex items-center gap-3"><HeartMark className="size-7 text-gold" /><h2 className="font-display text-2xl font-extrabold">Safe by design</h2></div>
            <ul className="mt-6 space-y-4">
              {safeguards.map((s) => (
                <li key={s} className="flex gap-3 leading-relaxed text-brown"><span className="mt-2 size-2 shrink-0 rounded-full bg-gold" />{s}</li>
              ))}
            </ul>
            <a href="/safeguarding" className="mt-6 inline-flex items-center gap-2 font-bold hover:text-gold">Read our safeguarding policy <Arrow /></a>
          </div>
        </div>
      </section>

      <section id="book" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-24 sm:px-8">
        <div className="grid overflow-hidden rounded-[2.5rem] bg-gold lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-12">
            <Eyebrow className="text-brown-ink">Book a session</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Online booking opens soon.</h2>
            <p className="mt-4 max-w-lg text-lg font-medium text-brown-ink/80">
              Until then, request a session by WhatsApp or email. Tell us your first name, age, the topic you&rsquo;d like to talk
              about, and your parent or guardian&rsquo;s name and phone number.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.contact.whatsappHref} variant="dark">Request on WhatsApp <Arrow /></Button>
              <Button href={`mailto:${site.contact.email}?subject=Mentorship%20session%20request`} variant="cream">Request by email</Button>
            </div>
          </div>
          <div className="relative min-h-72">
            <Image src="/images/banners/tif25-117.webp" alt="A teen sharing with the group" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
