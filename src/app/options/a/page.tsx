import Image from "next/image";
import Link from "next/link";
import {
  site, nav, programmes, values, impact, upcomingEvent, mentorshipSteps,
  teenTestimonials, supporterTestimonials, waysToHelp, galleryPicks, tif2025,
} from "@/content/site";
import { Counter } from "@/components/Counter";
import { CopyrightYear } from "@/components/CopyrightYear";
import { Arrow, Chevron, Quote } from "@/components/Icons";

// OPTION A — Warm & Editorial

function SampleTag() {
  return (
    <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brown">
      Sample
    </span>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{children}</p>;
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brown/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Link href="/options/a" aria-label="Hearts by Charming home">
          <Image src="/brand/logo.png" alt="Hearts by Charming" width={1308} height={501} priority className="h-10 w-auto sm:h-11" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[15px] font-medium text-brown-deep">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                <a href="#" className="flex items-center gap-1 rounded-full px-3.5 py-2 hover:bg-sand">
                  {item.label}
                  {item.children && <Chevron className="size-3.5 opacity-60" />}
                </a>
                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-72 rounded-2xl border border-brown/10 bg-white p-2 shadow-xl shadow-brown/10">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <a href="#" className="block rounded-xl px-3.5 py-2.5 text-sm text-brown hover:bg-cream hover:text-brown-deep">{c.label}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#give" className="rounded-full bg-brown-deep px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-brown">Donate</a>
          <details className="group relative lg:hidden">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-brown/20 text-brown-deep" aria-label="Menu">
              <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" /></svg>
            </summary>
            <div className="absolute right-0 top-12 w-72 rounded-2xl border border-brown/10 bg-white p-3 shadow-xl">
              {nav.map((item) => (
                <a key={item.label} href="#" className="block rounded-xl px-3 py-2.5 font-medium text-brown-deep hover:bg-cream">{item.label}</a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export default function OptionA() {
  return (
    <div className="overflow-x-clip bg-cream text-brown-ink">
      <div className="bg-brown-deep px-4 py-2 text-center text-[13px] text-cream/85">
        {upcomingEvent.name} is coming —{" "}
        <a href={site.socials[1].href} className="font-semibold text-gold-light underline underline-offset-4">follow us on TikTok for updates</a>
      </div>
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-20">
            <div>
              <Eyebrow>A Christian mentorship organisation for teenagers</Eyebrow>
              <h1 className="mt-5 font-serif text-[2.9rem] font-medium leading-[1.04] tracking-tight text-brown-deep sm:text-6xl lg:text-7xl">
                Every teenager deserves someone{" "}
                <em className="font-serif italic text-gold">in their corner.</em>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-brown">
                We mentor, guide and empower teenagers to discover their identity, recognise their potential and
                embrace their purpose — early in life.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#mentorship" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-brown-ink transition hover:bg-gold-light">
                  Book a mentor <Arrow />
                </a>
                <a href="#give" className="inline-flex items-center gap-2 rounded-full border border-brown/25 px-7 py-3.5 font-semibold text-brown-deep transition hover:bg-sand">
                  Support our work
                </a>
              </div>
              <p className="mt-10 font-serif text-lg italic text-brown/80">&ldquo;{site.motto}&rdquo;</p>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] shadow-2xl shadow-brown/20">
                <Image src="/images/banners/tif25-89.webp" alt="A smiling teenager at Teens in Focus 2025" fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-[50%_40%]" />
              </div>
              <div className="absolute -bottom-6 -left-4 size-36 overflow-hidden rounded-full border-[6px] border-cream shadow-xl sm:-left-10 sm:size-44">
                <Image src="/images/banners/tif25-39.webp" alt="A teen speaking at a session" fill sizes="176px" className="object-cover object-[30%_40%]" />
              </div>
              <div className="absolute -right-2 top-10 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-right-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">Teens in Focus 2025</p>
                <p className="font-serif text-lg text-brown-deep">Maiden edition</p>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT */}
        <section className="border-y border-brown/10 bg-sand/60">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
            <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
              {impact.map((s) => (
                <div key={s.label} className="px-4 text-center md:border-l md:border-brown/15 md:first:border-l-0">
                  <p className="font-serif text-5xl font-medium text-brown-deep"><Counter value={s.value} suffix={s.suffix} /></p>
                  <p className="mt-2 text-sm text-brown">{s.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-brown/60">Figures shown are samples for the design preview.</p>
          </div>
        </section>

        {/* WHO WE ARE / FOUNDER */}
        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] max-w-md overflow-hidden rounded-[2.5rem]">
              <Image src="/images/banners/tif25-34.webp" alt="Founder Ezi Esther Isioma (Charming) hosting Teens in Focus 2025" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-top" />
            </div>
            <div className="absolute -bottom-6 right-0 max-w-xs rounded-3xl bg-brown-deep p-6 text-cream shadow-2xl sm:right-6 lg:-right-4">
              <p className="font-serif text-lg italic leading-snug">&ldquo;The teenage years are too important to be navigated without guidance.&rdquo;</p>
              <p className="mt-3 text-sm text-gold-light">Ezi Esther Isioma (Charming), Founder</p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight text-brown-deep sm:text-5xl">
              Born from a burden, built on <em className="italic text-gold">love</em>.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brown">
              What began as a small school fellowship during our founder&rsquo;s NYSC year — Bible studies, prayer and honest
              conversations with teenagers — has grown into a vision to reach, guide and empower many more.
            </p>
            <p className="mt-4 leading-relaxed text-brown">
              Today we create opportunities, build meaningful relationships and provide the support teenagers need to
              become confident, responsible and purpose-driven.
            </p>
            <a href="#" className="mt-8 inline-flex items-center gap-2 font-semibold text-brown-deep underline decoration-gold decoration-2 underline-offset-8 hover:text-gold">
              Read our story <Arrow />
            </a>
          </div>
        </section>

        {/* UPCOMING EVENT */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-brown-deep text-cream">
            <Image src="/images/banners/tif25-12.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brown-deep via-brown-deep/90 to-brown-deep/40" />
            <div className="grid gap-10 p-8 sm:p-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">Upcoming · {upcomingEvent.edition}</p>
                <h2 className="mt-4 font-serif text-4xl font-medium sm:text-6xl">{upcomingEvent.name}</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{upcomingEvent.blurb}</p>
              </div>
              <div className="rounded-3xl border border-cream/15 bg-cream/5 p-6 backdrop-blur">
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4"><dt className="text-cream/60">Date</dt><dd className="font-semibold">{upcomingEvent.date}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-cream/60">Venue</dt><dd className="font-semibold">{upcomingEvent.venue}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-cream/60">Last edition</dt><dd className="text-right font-semibold">{tif2025.theme}</dd></div>
                </dl>
                <a href="#" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-brown-ink hover:bg-gold-light">
                  Register interest <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMMES */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Our programmes</Eyebrow>
              <h2 className="mt-4 max-w-2xl font-serif text-4xl font-medium tracking-tight text-brown-deep sm:text-5xl">
                Seven ways we walk alongside teenagers.
              </h2>
            </div>
            <a href="#" className="inline-flex items-center gap-2 font-semibold text-brown-deep hover:text-gold">All programmes <Arrow /></a>
          </div>
          <a href="#" className="group mt-12 grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-brown/10 lg:grid-cols-2">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-96">
              <Image src={programmes[0].image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="w-fit rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-brown-deep">Flagship · {programmes[0].tag}</span>
              <h3 className="mt-4 font-serif text-4xl font-medium text-brown-deep group-hover:text-gold">{programmes[0].name}</h3>
              <p className="mt-4 leading-relaxed text-brown">{programmes[0].body}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brown-deep">Learn more <Arrow /></span>
            </div>
          </a>
          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.slice(1).map((p) => (
              <a key={p.slug} href="#" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                  <Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-brown-deep">{p.tag}</span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-brown-deep group-hover:text-gold">{p.name}</h3>
                <p className="mt-2 leading-relaxed text-brown">{p.summary}</p>
              </a>
            ))}
          </div>
        </section>

        {/* MENTORSHIP */}
        <section id="mentorship" className="bg-sand/70">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Mentorship</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-brown-deep sm:text-5xl">
                Need someone to talk to? <em className="italic text-gold">Book a session.</em>
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-brown">
                Our trusted mentors make time for the questions teenagers carry — about identity, school, friendships,
                faith and the future. Safe, supervised, and built around you.
              </p>
              <a href="#" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brown-deep px-7 py-3.5 font-semibold text-cream hover:bg-brown">
                Request a mentorship session <Arrow />
              </a>
            </div>
            <ol className="space-y-4">
              {mentorshipSteps.map((s, i) => (
                <li key={s.title} className="flex gap-5 rounded-3xl bg-cream p-6 shadow-sm">
                  <span className="font-serif text-4xl italic text-gold">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-brown-deep">{s.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-brown">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* VALUES MARQUEE */}
        <section aria-label="Our values" className="overflow-hidden border-b border-brown/10 py-10">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
            {[...values, ...values].map((v, i) => (
              <span key={i} className="flex items-center gap-10 font-serif text-4xl italic text-brown-deep sm:text-5xl">
                {v.name}<span className="text-2xl not-italic text-gold">✦</span>
              </span>
            ))}
          </div>
        </section>

        {/* TEEN STORIES */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Eyebrow>Voices of teenagers</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-medium tracking-tight text-brown-deep sm:text-5xl">In their own words.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {teenTestimonials.map((t) => (
              <figure key={t.quote} className="flex flex-col rounded-[2rem] border border-brown/10 bg-white p-8">
                <div className="flex items-center justify-between"><Quote className="size-8 text-gold" /><SampleTag /></div>
                <blockquote className="mt-5 flex-1 font-serif text-xl leading-snug text-brown-deep">{t.quote}</blockquote>
                <figcaption className="mt-6 text-sm text-brown"><span className="font-semibold text-brown-deep">{t.who}</span> · {t.context}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Moments</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-brown-deep sm:text-5xl">From Teens in Focus 2025</h2>
            </div>
            <a href="#" className="inline-flex items-center gap-2 font-semibold text-brown-deep hover:text-gold">View the gallery <Arrow /></a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {galleryPicks.map((g) => (
              <div key={g.src} className="relative aspect-square overflow-hidden rounded-3xl">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        </section>

        {/* SUPPORTERS */}
        <section className="bg-brown-deep text-cream">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">Our supporters</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl font-medium tracking-tight sm:text-5xl">The hearts behind the work.</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {supporterTestimonials.map((t) => (
                <figure key={t.quote} className="rounded-[2rem] border border-cream/10 bg-cream/5 p-8">
                  <div className="flex items-center justify-between"><Quote className="size-8 text-gold" /><SampleTag /></div>
                  <blockquote className="mt-5 font-serif text-2xl leading-snug">{t.quote}</blockquote>
                  <figcaption className="mt-6 text-sm text-gold-light">{t.who}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-14 border-t border-cream/10 pt-10">
              <p className="text-sm text-cream/60">Teens in Focus 2025 was made possible with</p>
              <p className="mt-3 flex flex-wrap gap-x-10 gap-y-2 font-serif text-2xl text-cream/90">
                {tif2025.partners.map((p) => <span key={p}>{p}</span>)}
              </p>
            </div>
          </div>
        </section>

        {/* WAYS TO HELP */}
        <section id="give" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="text-center">
            <Eyebrow>Join the movement</Eyebrow>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-medium tracking-tight text-brown-deep sm:text-5xl">
              Help a teenager discover their purpose.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {waysToHelp.map((w, i) => (
              <div key={w.title} className={`flex flex-col rounded-[2rem] p-8 ${i === 0 ? "bg-gold text-brown-ink" : "bg-white ring-1 ring-brown/10"}`}>
                <h3 className="font-serif text-3xl font-medium">{w.title}</h3>
                <p className={`mt-3 flex-1 leading-relaxed ${i === 0 ? "text-brown-ink/80" : "text-brown"}`}>{w.text}</p>
                <a href="#" className={`mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 font-semibold ${i === 0 ? "bg-brown-ink text-cream" : "bg-brown-deep text-cream"}`}>
                  {w.cta} <Arrow />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <div className="grid items-center gap-8 rounded-[2.5rem] bg-sand/80 p-8 sm:p-14 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl font-medium text-brown-deep sm:text-4xl">Stay connected</h2>
              <p className="mt-3 text-brown">Stories, events and ways to help — straight to your inbox, once a month.</p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="a-email" className="sr-only">Email address</label>
              <input id="a-email" type="email" placeholder="Your email address" className="h-13 flex-1 rounded-full border border-brown/20 bg-cream px-6 py-3.5 text-brown-ink placeholder:text-brown/50" />
              <button type="button" className="rounded-full bg-brown-deep px-7 py-3.5 font-semibold text-cream hover:bg-brown">Subscribe</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-brown/10 bg-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image src="/brand/logo-full.png" alt="Hearts by Charming" width={1405} height={616} className="h-20 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brown">A Christian, teen-focused organisation mentoring teenagers to discover their identity and purpose.</p>
          </div>
          {[
            { h: "Explore", l: ["About us", "Programmes", "Mentorship", "Gallery"] },
            { h: "Get involved", l: ["Donate", "Volunteer", "Partner", "Become a mentor"] },
          ].map((c) => (
            <div key={c.h}>
              <p className="font-serif text-lg font-medium text-brown-deep">{c.h}</p>
              <ul className="mt-3 space-y-2 text-sm text-brown">{c.l.map((x) => <li key={x}><a href="#" className="hover:text-gold">{x}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <p className="font-serif text-lg font-medium text-brown-deep">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-brown">
              <li><a href={`mailto:${site.contact.email}`} className="hover:text-gold">{site.contact.email}</a></li>
              <li><a href={site.contact.phoneHref} className="hover:text-gold">{site.contact.phone}</a></li>
              {site.socials.map((s) => <li key={s.label}><a href={s.href} className="hover:text-gold">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-brown/10 py-6 pb-20 text-center text-sm text-brown/70">© <CopyrightYear /> {site.name} · {site.motto}</div>
      </footer>
    </div>
  );
}
