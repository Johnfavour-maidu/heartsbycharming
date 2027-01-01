import { website, Updates } from "@/lib/website";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pathwayExtras, pathways } from "@/content/involve";
import { site } from "@/content/site";
import { Arrow, HeartMark } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { PathwayTabs } from "@/components/site/PathwayTabs";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { JoinForm, MentorForm, VolunteerForm } from "@/components/forms/SiteForms";

export const metadata: Metadata = {
  title: "Join us",
  description: "Volunteer, become a mentor or join as a teen — find your place in the Hearts by Charming story.",
};

const order = ["volunteer", "mentor", "join"] as const;
const labels: Record<(typeof order)[number], { tab: string; lists: [string, string]; form: React.ReactNode; formTitle: string; faqTitle: string }> = {
  volunteer: { tab: "Volunteer", lists: ["Ways to volunteer", "Who we're looking for"], form: <VolunteerForm />, formTitle: "Apply to volunteer", faqTitle: "Questions about volunteering?" },
  mentor: { tab: "Become a Mentor", lists: ["What mentors do", "Who can mentor"], form: <><p className="mb-6 rounded-2xl bg-cream/10 px-5 py-3 text-cream/85">Want to sign up for events and follow your journey? <a href="/account/register" className="font-bold text-gold-light underline">Create an account</a> instead.</p><MentorForm /></>, formTitle: "Mentor expression of interest", faqTitle: "Questions about mentoring?" },
  join: { tab: "Join as a Teen", lists: ["What you'll grow in", "Who can join"], form: <><p className="mb-6 rounded-2xl bg-cream/10 px-5 py-3 text-cream/85">Want to sign up for events and follow your journey? <a href="/account/register" className="font-bold text-gold-light underline">Create an account</a> instead.</p><JoinForm /></>, formTitle: "Teen community registration", faqTitle: "Questions about joining?" },
};

export default async function GetInvolvedPage() {
  const {copy} = await website("get-involved");
  const tabs = order.map((slug) => {
    const p = pathways.find((x) => x.slug === slug)!;
    const l = labels[slug];
    const x = pathwayExtras[slug];
    return {
      id: slug,
      label: l.tab,
      short: p.short,
      panel: (
        <div>
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] shadow-lg">
                <Image src={x.photo} alt={x.photoAlt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
                <span className="absolute bottom-3 left-3 rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brown-ink shadow">{l.tab}</span>
              </div>
              <p className="text-lg leading-relaxed text-brown">{p.intro}</p>
              <a href={`#form-${slug}`} className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-bold text-brown-ink lg:hidden">
                Skip to the form <span aria-hidden>↓</span>
              </a>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-[1.5rem] bg-sand/70 p-5">
                  <h3 className="font-display text-lg font-extrabold">{l.lists[0]}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.roles.map((r) => <li key={r} className="rounded-full bg-cream px-3 py-1.5 text-sm font-semibold text-brown-ink ring-1 ring-brown/10">{r}</li>)}
                  </ul>
                </div>
                <div className="rounded-[1.5rem] bg-brown-ink p-5 text-cream">
                  <h3 className="font-display text-lg font-extrabold">{l.lists[1]}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.who.map((r) => <li key={r} className="rounded-full bg-cream/10 px-3 py-1.5 text-sm font-semibold">{r}</li>)}
                  </ul>
                </div>
              </div>

              {"commitments" in p && p.commitments && (
                <div className="rounded-[1.5rem] bg-gold p-5">
                  <h3 className="font-display text-lg font-extrabold">{copy.text1}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.commitments.map((c) => <li key={c} className="rounded-full bg-cream/60 px-3 py-1.5 text-sm font-semibold">{c}</li>)}
                  </ul>
                </div>
              )}

              <div className="rounded-[1.5rem] bg-white p-5 ring-1 ring-brown/10">
                <h3 className="font-display text-lg font-extrabold">{copy.text2}</h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                  {x.steps.map((st, i) => (
                    <li key={st.title} className="flex gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brown-ink font-display text-sm font-extrabold text-gold">{i + 1}</span>
                      <span>
                        <span className="block font-display font-extrabold leading-tight">{st.title}</span>
                        <span className="block text-sm leading-snug text-brown">{st.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {x.quote.text && (
                <figure className="relative rounded-[1.5rem] bg-brown-ink p-6 text-cream">
                  <span aria-hidden className="absolute -top-4 left-5 font-display text-6xl leading-none text-gold">{copy.text3}</span>
                  <blockquote className="font-display text-lg font-bold leading-snug">{x.quote.text}</blockquote>
                  <figcaption className="mt-2 text-sm font-semibold text-gold-light">{x.quote.who}</figcaption>
                </figure>
              )}
            </div>

            <div id={`form-${slug}`} className="scroll-mt-28 self-start rounded-[2rem] bg-brown-deep p-6 text-cream sm:p-10">
              <Eyebrow className="text-gold">{p.cta}</Eyebrow>
              <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{l.formTitle}</h3>
              <p className="mt-3 text-cream/75">{copy.text4}</p>
              {slug === "join" && (
                <p className="mt-3 text-sm text-cream/60">
                  Teens under 18 need a parent or guardian&rsquo;s permission. See our <Link href="/safeguarding" className="underline">safeguarding policy</Link>.
                </p>
              )}
              <div className="mt-8">{l.form}</div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.6fr_1.4fr]">
            <div>
              <h3 className="font-display text-3xl font-extrabold tracking-tight">{l.faqTitle}</h3>
              <p className="mt-2 text-brown">Still unsure? <a href={site.contact.whatsappHref} className="font-bold text-brown-ink underline decoration-gold decoration-2 underline-offset-4">Ask us on WhatsApp</a>.</p>
            </div>
            <ul className="grid gap-3 md:grid-cols-2 md:items-start">
              {x.faqs.map((f) => (
                <li key={f.q}>
                  <details className="group rounded-2xl bg-sand/70 ring-1 ring-brown/10 transition open:bg-sand">
                    <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="flex-1 font-display font-extrabold leading-snug">{f.q}</span>
                      <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-brown-ink text-gold transition-transform duration-300 group-open:rotate-45">
                        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                      </span>
                    </summary>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-brown">{f.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    };
  });

  return (
    <>
      <PageHero
        compact
        eyebrow="Join us"
        title={<>{copy.headline} <span className="text-gold">{copy.text5}</span></>}
        intro={<p>{copy.text6}</p>}
        image={copy.photo1}
        imageAlt={copy.description1}
        sticker="Pick your path ✦"
      />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <Reveal>
          <PathwayTabs tabs={tabs} />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <Link href="/donate" className="group flex h-full flex-col justify-between gap-6 rounded-[2rem] bg-gold p-7 text-brown-ink transition hover:-translate-y-1 sm:p-8">
              <HeartMark className="size-8" />
              <div>
                <p className="font-display text-3xl font-extrabold">{copy.text7}</p>
                <p className="mt-1 font-medium text-brown-ink/80">{copy.text8}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-bold">Donate <Arrow /></span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <Link href="/get-involved/partner" className="group flex h-full flex-col justify-between gap-6 rounded-[2rem] bg-brown-ink p-7 text-cream transition hover:-translate-y-1 sm:p-8">
              <span className="w-fit rounded-full bg-cream/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-gold">{copy.text9}</span>
              <div>
                <p className="font-display text-3xl font-extrabold">{copy.text10}</p>
                <p className="mt-1 text-cream/75">{copy.text11}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-bold text-gold-light">Partner with us <Arrow /></span>
              </div>
            </Link>
          </Reveal>
        </div>
        <p className="mt-6 text-sm text-brown/80">Questions first? <a href={site.contact.whatsappHref} className="font-bold underline">WhatsApp us</a>.</p>
      </section>

      <CtaBand />
    </>
  );
}

