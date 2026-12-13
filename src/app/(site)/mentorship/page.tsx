import type { Metadata } from "next";
import { mentorshipSteps, site } from "@/content/site";
import { mentorshipTopics } from "@/content/involve";
import { Arrow, HeartMark } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { MentorshipForm } from "@/components/forms/SiteForms";
import { Reveal } from "@/components/Reveal";
import { TopicChips } from "@/components/site/TopicChips";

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

const meetOptions = [
  { icon: "💻", title: "Online", text: "A video or voice call on an approved platform, from wherever you are." },
  { icon: "🤝", title: "In person", text: "Meet in a safe, public setting, or at one of our events." },
  { icon: "✨", title: "Not sure?", text: "Choose “Either” on the form and we’ll suggest what works best for you." },
];

const parentPoints = [
  { title: "Your consent comes first", text: "Teens under 18 need a parent or guardian’s details and agreement before any session." },
  { title: "We contact you to confirm", text: "Our team reaches out to you to agree a time before a session is booked." },
  { title: "Screened, trained mentors", text: "Every mentor is screened, trained and agrees to our safeguarding policy." },
  { title: "Never private arrangements", text: "Sessions are approved by our team. Mentors don’t get your teen’s contact details until then." },
  { title: "Safe places only", text: "Online sessions use approved platforms; in-person sessions happen in safe, public settings." },
  { title: "Kept in the loop", text: "We keep parents and guardians informed about mentorship sessions and events." },
];

const nextSteps = [
  { title: "We contact your parent or guardian", text: "To confirm they’re happy and agree a time that works." },
  { title: "We match you with a mentor", text: "A trusted, trained mentor who fits what you want to talk about." },
  { title: "Your session is confirmed", text: "You’ll get the time and the place or link. Then just show up as you are." },
];

const mentorshipFaqs = [
  { q: "Does mentorship cost anything?", a: "Most of our programmes are free for teenagers, thanks to our partners and donors. If there is ever a cost, it will be clearly stated before you book." },
  { q: "Will my parents know?", a: "Yes. If you’re under 18 we need a parent or guardian’s name and phone number, and we contact them to confirm before any session. We keep them informed, so everything is out in the open and you’re safe." },
  { q: "Is what I share private?", a: "Your mentor will treat what you share with care and respect. The one exception is if they’re worried about your safety or someone else’s. Then they must tell someone who can help keep you safe." },
  { q: "Who are the mentors?", a: "Caring adults who are screened, trained and agree to our safeguarding policy. Many are young professionals who remember what being a teenager felt like." },
  { q: "What if I don’t click with my mentor?", a: "That’s okay, it happens. Just tell us and we’ll find you someone who’s a better fit." },
  { q: "Do I have to be a Christian?", a: "No. We are a Christian organisation and faith is one of the topics you can talk about, but every teenager is welcome, whatever their background or beliefs." },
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
        <Button href="/get-involved#mentor" variant="ghost">Become a mentor</Button>
      </PageHero>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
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

        {/* WAYS TO MEET */}
        <Reveal className="mt-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Ways to meet</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Pick what feels comfortable.</h2>
          </div>
          <p className="max-w-sm font-semibold text-brown">Most of our programmes are free for teenagers. If there&rsquo;s ever a cost, we&rsquo;ll tell you clearly first.</p>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {meetOptions.map((m, i) => (
            <Reveal key={m.title} variant="zoom" delay={i * 110} className="flex gap-4 rounded-[1.75rem] bg-white p-6 ring-1 ring-brown/10">
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold text-2xl">{m.icon}</span>
              <div>
                <h3 className="font-display text-xl font-extrabold">{m.title}</h3>
                <p className="mt-1 leading-relaxed text-brown">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TOPICS + SAFE BY DESIGN */}
      <section className="bg-brown-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:py-16">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">What can we <span className="text-gold">talk about?</span></h2>
            <p className="mt-4 text-lg text-cream/70">Anything that matters to you. Tap a topic to start booking:</p>
            <TopicChips topics={mentorshipTopics} />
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

      {/* FOR PARENTS */}
      <section id="parents" className="scroll-mt-24 bg-sand/60">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
          <Reveal>
            <Eyebrow>For parents &amp; guardians</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">You&rsquo;re part of it, every step.</h2>
            <p className="mt-4 text-lg text-brown">
              We see parents and guardians as partners. Nothing is arranged behind your back, and you can ask us anything, at any time.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={site.contact.whatsappHref} variant="dark">Ask us on WhatsApp <Arrow /></Button>
              <Button href="/safeguarding" variant="cream">Safeguarding policy</Button>
            </div>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {parentPoints.map((pt, i) => (
              <Reveal as="li" key={pt.title} delay={i * 90} className="rounded-2xl bg-cream p-5 ring-1 ring-brown/10">
                <p className="flex items-center gap-2 font-display text-lg font-extrabold"><HeartMark className="size-4 shrink-0 text-gold-deep" />{pt.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-brown">{pt.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>Book a session</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Request your mentorship session.</h2>
            <p className="mt-4 text-lg text-brown">Fill in the form. Here&rsquo;s what happens next:</p>
            <ol className="relative mt-6 space-y-5 border-l-2 border-gold/50 pl-7">
              {nextSteps.map((n, i) => (
                <li key={n.title} className="relative">
                  <span className="absolute -left-[2.55rem] top-0 grid size-8 place-items-center rounded-full bg-brown-ink font-display text-sm font-extrabold text-gold">{i + 1}</span>
                  <p className="font-display text-lg font-extrabold">{n.title}</p>
                  <p className="text-brown">{n.text}</p>
                </li>
              ))}
            </ol>

            <div role="note" className="mt-8 rounded-2xl border-2 border-red-700/30 bg-red-50 p-5 text-brown-ink">
              <p className="font-display text-lg font-extrabold text-red-800">Need help right now?</p>
              <p className="mt-1 text-sm leading-relaxed">
                Mentorship isn&rsquo;t an emergency service, and replies can take a little time. If you&rsquo;re in danger, being hurt, or thinking about
                hurting yourself, call <a href="tel:112" className="font-extrabold text-red-800 underline">112</a> (free, from any network in Nigeria)
                or tell a trusted adult straight away, like a parent, teacher or pastor.
              </p>
            </div>
            <p className="mt-5 text-sm text-brown/80">Prefer to chat first? <a href={site.contact.whatsappHref} className="font-bold underline">Message us on WhatsApp</a>.</p>
          </Reveal>
          <Reveal variant="zoom" delay={150} className="self-start rounded-[2rem] bg-white p-6 ring-1 ring-brown/10 sm:p-10">
            <MentorshipForm />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:pb-16">
          <Reveal>
            <Eyebrow>Mentorship FAQ</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Good questions.</h2>
            <p className="mt-4 text-brown">Something else on your mind? <a href={site.contact.whatsappHref} className="font-bold text-brown-ink underline decoration-gold decoration-2 underline-offset-4">Ask us on WhatsApp</a>.</p>
          </Reveal>
          <ul className="grid gap-3">
            {mentorshipFaqs.map((f, i) => (
              <Reveal as="li" key={f.q} delay={i * 70}>
                <details className="group rounded-2xl bg-sand/70 ring-1 ring-brown/10 transition open:bg-sand">
                  <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="flex-1 font-display text-lg font-extrabold leading-snug">{f.q}</span>
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-brown-ink text-gold transition-transform duration-300 group-open:rotate-45">
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-brown">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
