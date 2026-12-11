import Image from "next/image";
import Link from "next/link";
import {
  site, nav, programmes, values, impact, upcomingEvent, mentorshipSteps,
  teenTestimonials, supporterTestimonials, waysToHelp, galleryPicks, tif2025,
} from "@/content/site";
import { Counter } from "@/components/Counter";
import { CopyrightYear } from "@/components/CopyrightYear";
import { Arrow, Chevron, HeartMark, Quote } from "@/components/Icons";

// OPTION B — Bold & Energetic

function SampleTag({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${dark ? "bg-cream/10 text-cream/70" : "bg-brown-ink/10 text-brown-ink/70"}`}>
      Sample
    </span>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-brown-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Link href="/options/b" aria-label="Hearts by Charming home">
          <Image src="/brand/logo-light.png" alt="Hearts by Charming" width={1308} height={501} priority className="h-10 w-auto sm:h-11" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 text-[15px] font-semibold text-cream/85">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                <a href="#" className="flex items-center gap-1 rounded-full px-3.5 py-2 hover:bg-cream/10 hover:text-cream">
                  {item.label}
                  {item.children && <Chevron className="size-3.5 text-gold" />}
                </a>
                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-72 rounded-2xl bg-cream p-2 shadow-2xl">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <a href="#" className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brown-deep hover:bg-gold-soft">
                            {c.label}<Arrow className="size-3.5 opacity-50" />
                          </a>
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
          <a href="#give" className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-brown-ink transition hover:bg-gold-light">
            <HeartMark className="size-4" /> Donate
          </a>
          <details className="relative lg:hidden">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full bg-cream/10 text-cream" aria-label="Menu">
              <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" /></svg>
            </summary>
            <div className="absolute right-0 top-12 w-72 rounded-2xl bg-cream p-3 shadow-2xl">
              {nav.map((item) => (
                <a key={item.label} href="#" className="block rounded-xl px-3 py-2.5 font-semibold text-brown-deep hover:bg-gold-soft">{item.label}</a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

const cardTones = ["bg-gold text-brown-ink", "bg-cream text-brown-ink", "bg-brown text-cream"];

export default function OptionB() {
  return (
    <div className="overflow-x-clip bg-brown-ink text-cream">
      <div className="bg-gold px-4 py-2 text-center text-[13px] font-semibold text-brown-ink">
        {upcomingEvent.name} is loading… <a href={site.socials[1].href} className="underline underline-offset-4">Follow @hbc_teens on TikTok</a>
      </div>
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-40 -top-40 size-[40rem] rounded-full bg-gold/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-60 -left-40 size-[36rem] rounded-full bg-brown/50 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-1.5 text-sm font-semibold text-gold-light">
                <HeartMark className="size-4 text-gold" /> Faith · Mentorship · Purpose
              </p>
              <h1 className="mt-6 font-display text-[3.4rem] font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.6rem]">
                Your story <br className="hidden sm:block" />
                matters. <span className="text-gold">Your purpose</span> starts now.
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-cream/75">
                Hearts by Charming is a Christian community that mentors teenagers to discover who they are, what
                they&rsquo;re made for, and how to lead with character.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#mentorship" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-brown-ink transition hover:-translate-y-0.5 hover:bg-gold-light">
                  Book a mentor <Arrow />
                </a>
                <a href="#" className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-4 font-bold text-brown-ink transition hover:-translate-y-0.5">
                  Join as a teen
                </a>
              </div>
            </div>
            {/* collage */}
            <div className="relative mx-auto h-[30rem] w-full max-w-lg sm:h-[34rem]">
              <div className="absolute left-0 top-6 h-72 w-56 -rotate-6 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl sm:h-80 sm:w-64">
                <Image src="/images/banners/tif25-111.webp" alt="A teen participant making a peace sign" fill priority sizes="260px" className="object-cover" />
              </div>
              <div className="absolute right-0 top-0 h-64 w-52 rotate-6 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl sm:h-72 sm:w-60">
                <Image src="/images/banners/tif25-89.webp" alt="A smiling teen at Teens in Focus" fill priority sizes="240px" className="object-cover object-top" />
              </div>
              <div className="absolute bottom-0 left-1/2 h-56 w-80 -translate-x-1/2 rotate-2 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl sm:w-96">
                <Image src="/images/banners/tif25-24.webp" alt="Teens playing an energetic game" fill sizes="384px" className="object-cover" />
              </div>
              <span className="absolute left-2 top-[19rem] -rotate-12 rounded-full bg-gold px-4 py-2 text-sm font-extrabold text-brown-ink shadow-lg sm:top-[21rem]">
                Teens in Focus &rsquo;25 ✦
              </span>
              <span className="absolute right-2 top-[16rem] rotate-6 rounded-full bg-cream px-4 py-2 text-sm font-extrabold text-brown-ink shadow-lg sm:top-[18rem]">
                You belong here ♥
              </span>
            </div>
          </div>
        </section>

        {/* VALUES MARQUEE */}
        <section aria-label="Our values" className="-rotate-1 overflow-hidden bg-gold py-4">
          <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
            {[...values, ...values, ...values].map((v, i) => (
              <span key={i} className="flex items-center gap-8 font-display text-3xl font-extrabold uppercase tracking-tight text-brown-ink sm:text-4xl">
                {v.name}<HeartMark className="size-6" />
              </span>
            ))}
          </div>
        </section>

        {/* IMPACT */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {impact.map((s) => (
              <div key={s.label} className="rounded-3xl bg-cream/5 p-6 ring-1 ring-cream/10">
                <p className="font-display text-5xl font-extrabold text-gold sm:text-6xl"><Counter value={s.value} suffix={s.suffix} /></p>
                <p className="mt-2 text-sm font-medium text-cream/70">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-cream/40">Figures shown are samples for the design preview.</p>
        </section>

        {/* WHO WE ARE */}
        <section className="bg-cream text-brown-ink">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-gold">Who we are</p>
              <p className="mt-5 font-display text-3xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
                We started with a small school fellowship, some Bibles, and a lot of honest conversations.{" "}
                <span className="text-brown/50">Now we&rsquo;re raising a generation of purpose-driven, value-centered, confident teenagers.</span>
              </p>
              <a href="#" className="mt-9 inline-flex items-center gap-2 rounded-full bg-brown-ink px-7 py-4 font-bold text-cream hover:bg-brown-deep">
                Read our story <Arrow />
              </a>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="relative aspect-[4/5] rotate-2 overflow-hidden rounded-[2rem] shadow-2xl">
                <Image src="/images/banners/tif25-167.webp" alt="Founder Charming with the special guest of honour at Teens in Focus 2025" fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover object-top" />
              </div>
              <div className="absolute -bottom-5 -left-5 -rotate-3 rounded-2xl bg-gold px-5 py-3 shadow-xl">
                <p className="font-display text-lg font-extrabold leading-tight text-brown-ink">Ezi Esther Isioma</p>
                <p className="text-sm font-semibold text-brown-ink/75">&ldquo;Charming&rdquo; · Founder</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMMES */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
              What we <span className="text-gold">do.</span>
            </h2>
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-5 py-3 font-bold hover:bg-cream/20">All programmes <Arrow /></a>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {programmes.map((p, i) => (
              <a key={p.slug} href="#" className={`group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-[2rem] p-7 ${i === 0 ? "md:col-span-2 lg:min-h-[26rem]" : ""}`}>
                <Image src={p.image} alt="" fill sizes={i === 0 ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, 50vw"} className="-z-10 object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brown-ink via-brown-ink/55 to-brown-ink/0" />
                <span className="absolute right-6 top-6 font-display text-5xl font-extrabold text-cream/25">0{i + 1}</span>
                <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brown-ink">{p.tag}</span>
                <h3 className={`mt-3 font-display font-extrabold leading-tight ${i === 0 ? "text-4xl" : "text-2xl"}`}>{p.name}</h3>
                <p className="mt-2 max-w-md text-cream/80">{p.summary}</p>
              </a>
            ))}
            <a href="#give" className="flex min-h-80 flex-col justify-between rounded-[2rem] bg-gold p-7 text-brown-ink">
              <HeartMark className="size-10" />
              <div>
                <h3 className="font-display text-3xl font-extrabold leading-tight">Sponsor a teen&rsquo;s next step</h3>
                <p className="mt-2 font-medium text-brown-ink/75">Scholarships, materials and mentorship — your gift goes straight to the work.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold">Give now <Arrow /></span>
              </div>
            </a>
          </div>
        </section>

        {/* UPCOMING EVENT */}
        <section className="bg-gold text-brown-ink">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
            <div>
              <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em]">Up next · {upcomingEvent.edition}</p>
              <h2 className="mt-3 font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-8xl">
                Teens in <br />Focus <span className="text-cream">2026</span>
              </h2>
            </div>
            <div>
              <p className="text-lg font-medium leading-relaxed text-brown-ink/80">{upcomingEvent.blurb}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
                <span className="rounded-full bg-brown-ink/10 px-4 py-2">📅 {upcomingEvent.date}</span>
                <span className="rounded-full bg-brown-ink/10 px-4 py-2">📍 {upcomingEvent.venue}</span>
              </div>
              <a href="#" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brown-ink px-7 py-4 font-bold text-cream hover:bg-brown-deep">
                Get notified first <Arrow />
              </a>
              <p className="mt-6 text-sm font-semibold text-brown-ink/70">Last year&rsquo;s theme: &ldquo;{tif2025.theme}&rdquo;</p>
            </div>
          </div>
        </section>

        {/* MENTORSHIP */}
        <section id="mentorship" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="overflow-hidden rounded-[2.5rem] bg-brown-deep ring-1 ring-cream/10">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-72">
                <Image src="/images/banners/tif25-42.webp" alt="A mentor speaking with teenagers" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="p-8 sm:p-12">
                <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-gold">1-on-1 mentorship</p>
                <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Got questions about life? Talk to a mentor.</h2>
                <ol className="mt-8 space-y-5">
                  {mentorshipSteps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold font-display text-lg font-extrabold text-brown-ink">{i + 1}</span>
                      <div>
                        <h3 className="font-display text-lg font-bold">{s.title}</h3>
                        <p className="mt-1 text-cream/70">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <a href="#" className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-brown-ink hover:bg-gold-light">
                  Book my session <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* TEEN STORIES */}
        <section className="bg-cream text-brown-ink">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <h2 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
              Real talk from <span className="text-gold">real teens.</span>
            </h2>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {teenTestimonials.map((t, i) => (
                <figure key={t.quote} className={`flex flex-col rounded-[2rem] p-8 shadow-xl transition hover:rotate-0 ${cardTones[i]} ${["-rotate-2", "rotate-1", "-rotate-1"][i]}`}>
                  <div className="flex items-center justify-between"><Quote className="size-9 opacity-80" /><SampleTag dark={i === 2} /></div>
                  <blockquote className="mt-5 flex-1 font-display text-xl font-bold leading-snug">{t.quote}</blockquote>
                  <figcaption className="mt-6 text-sm font-semibold opacity-75">{t.who} · {t.context}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY STRIP */}
        <section className="py-24">
          <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
            <h2 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">The vibes ✦</h2>
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-5 py-3 font-bold hover:bg-cream/20">Full gallery <Arrow /></a>
          </div>
          <div className="mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-4 sm:px-8 [scrollbar-width:none]">
            {galleryPicks.map((g, i) => (
              <div key={g.src} className={`relative h-80 shrink-0 snap-start overflow-hidden rounded-[2rem] ${i % 3 === 1 ? "w-64" : "w-[26rem] max-w-[85vw]"}`}>
                <Image src={g.src} alt={g.alt} fill sizes="420px" className="object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* SUPPORTERS */}
        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-gold">From our supporters</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {supporterTestimonials.map((t) => (
              <figure key={t.quote} className="rounded-[2rem] border-2 border-gold/60 p-8">
                <div className="flex items-center justify-between"><Quote className="size-9 text-gold" /><SampleTag dark /></div>
                <blockquote className="mt-5 font-display text-2xl font-bold leading-snug">{t.quote}</blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-gold-light">{t.who}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-full bg-cream/5 px-8 py-5 ring-1 ring-cream/10">
            <span className="text-sm font-semibold text-cream/60">Partners of Teens in Focus 2025</span>
            {tif2025.partners.map((p) => <span key={p} className="font-display text-xl font-extrabold">{p}</span>)}
          </div>
        </section>

        {/* WAYS TO HELP */}
        <section id="give" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <h2 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
            Be part of <span className="text-gold">someone&rsquo;s story.</span>
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {waysToHelp.map((w, i) => (
              <a key={w.title} href="#" className={`group flex min-h-72 flex-col justify-between rounded-[2rem] p-8 transition hover:-translate-y-1 ${cardTones[i]}`}>
                <h3 className="font-display text-4xl font-extrabold">{w.title}</h3>
                <div>
                  <p className="font-medium opacity-80">{w.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold">{w.cta} <Arrow /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="border-t border-cream/10">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-extrabold tracking-tight">Don&rsquo;t miss a thing.</h2>
              <p className="mt-2 text-cream/70">Events, stories and opportunities — once a month, no spam.</p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="b-email" className="sr-only">Email address</label>
              <input id="b-email" type="email" placeholder="you@example.com" className="flex-1 rounded-full bg-cream/10 px-6 py-4 text-cream ring-1 ring-cream/15 placeholder:text-cream/40" />
              <button type="button" className="rounded-full bg-gold px-7 py-4 font-bold text-brown-ink hover:bg-gold-light">Subscribe</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-black/30">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image src="/brand/logo-full-light.png" alt="Hearts by Charming" width={1405} height={616} className="h-20 w-auto" />
          </div>
          {[
            { h: "Explore", l: ["About us", "Programmes", "Mentorship", "Gallery"] },
            { h: "Get involved", l: ["Donate", "Volunteer", "Partner", "Become a mentor"] },
          ].map((c) => (
            <div key={c.h}>
              <p className="font-display font-extrabold text-gold">{c.h}</p>
              <ul className="mt-3 space-y-2 text-sm text-cream/75">{c.l.map((x) => <li key={x}><a href="#" className="hover:text-gold-light">{x}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <p className="font-display font-extrabold text-gold">Say hi</p>
            <ul className="mt-3 space-y-2 text-sm text-cream/75">
              <li><a href={`mailto:${site.contact.email}`} className="hover:text-gold-light">{site.contact.email}</a></li>
              <li><a href={site.contact.phoneHref} className="hover:text-gold-light">{site.contact.phone}</a></li>
              {site.socials.map((s) => <li key={s.label}><a href={s.href} className="hover:text-gold-light">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10 py-6 pb-20 text-center text-sm text-cream/50">© <CopyrightYear /> {site.name} · {site.motto}</div>
      </footer>
    </div>
  );
}
