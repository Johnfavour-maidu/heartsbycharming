import Image from "next/image";
import Link from "next/link";
import { programmes, values, upcomingEvent, mentorshipSteps, waysToHelp, galleryPicks, tif2025, anchorVerse } from "@/content/site";
import { getSettings } from "@/lib/settings";
import { founder } from "@/content/team";
import { Counter } from "@/components/Counter";
import { Countdown } from "@/components/Countdown";
import { Carousel } from "@/components/Carousel";
import { Reveal } from "@/components/Reveal";
import { Arrow, HeartMark, Quote } from "@/components/Icons";
import { Button, Eyebrow, SampleTag } from "@/components/site/ui";

const cardTones = ["bg-gold text-brown-ink", "bg-cream text-brown-ink", "bg-gold text-brown-ink"];

export default async function Home() {
  const { impact, impactIsSample, teenTestimonials, supporterTestimonials, event } = await getSettings();
  const year = event.name.match(/\d{4}$/)?.[0] ?? "";
  const eventBase = event.name.replace(/\s\d{4}$/, "");

  return (
    <div className="bg-brown-ink text-cream">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[40rem] max-w-[max(14rem,50vw)] max-h-[max(14rem,50vw)] rounded-full bg-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-60 -left-40 size-[36rem] max-w-[max(14rem,50vw)] max-h-[max(14rem,50vw)] rounded-full bg-brown/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
          <div>
            <p className="anim-rise inline-flex items-center gap-2 rounded-full border border-gold/35 bg-cream/10 px-4 py-1.5 text-sm font-semibold text-gold-light">
              <HeartMark className="size-4 text-gold" /> Faith · Mentorship · Purpose
            </p>
            <h1 className="mt-6 font-display text-[3.4rem] font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.6rem]">
              <span className="anim-rise block" style={{ animationDelay: "120ms" }}>Your story</span>
              <span className="anim-rise block" style={{ animationDelay: "260ms" }}>matters. <span className="text-gold">Your</span></span>
              <span className="anim-rise block text-gold" style={{ animationDelay: "400ms" }}>purpose</span>
              <span className="anim-rise block" style={{ animationDelay: "540ms" }}>starts now.</span>
            </h1>
            <p className="anim-rise mt-7 max-w-lg text-lg leading-relaxed text-cream/75" style={{ animationDelay: "700ms" }}>
              Hearts by Charming is a Christian community that mentors teenagers to discover who they are, what
              they&rsquo;re made for, and how to lead with character.
            </p>
            <div className="anim-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "850ms" }}>
              <Button href="/mentorship">Book a mentor <Arrow /></Button>
              <Button href="/get-involved#join" variant="cream">Join as a teen</Button>
            </div>
          </div>
          <div className="relative mx-auto h-[30rem] w-full max-w-lg sm:h-[34rem]">
            <div className="anim-drop absolute left-0 top-6 h-72 w-56 -rotate-6 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl sm:h-80 sm:w-64" style={{ animationDelay: "300ms, 1.5s" }}>
              <Image src="/images/banners/tif25-111.webp" alt="A teen participant making a peace sign" fill priority sizes="260px" className="object-cover" />
            </div>
            <div className="anim-drop absolute right-0 top-0 h-64 w-52 rotate-6 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl sm:h-72 sm:w-60" style={{ animationDelay: "450ms, 2.2s" }}>
              <Image src="/images/banners/tif25-89.webp" alt="A smiling teen at Teens in Focus" fill priority sizes="240px" className="object-cover object-top" />
            </div>
            <div className="anim-drop absolute bottom-0 left-1/2 h-56 w-80 -translate-x-1/2 rotate-2 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl sm:w-96" style={{ animationDelay: "600ms, 1.8s" }}>
              <Image src="/images/banners/tif25-24.webp" alt="Teens playing an energetic game" fill sizes="384px" className="object-cover" />
            </div>
            <span className="anim-pop absolute left-2 top-[19rem] z-10 -rotate-12 rounded-full bg-gold px-4 py-2 text-sm font-extrabold text-brown-ink shadow-lg sm:top-[21rem]" style={{ animationDelay: "1.1s" }}>
              Teens in Focus &rsquo;25 ✦
            </span>
            <span className="anim-pop absolute right-2 top-[16rem] z-10 rotate-6 rounded-full bg-cream px-4 py-2 text-sm font-extrabold text-brown-ink shadow-lg sm:top-[18rem]" style={{ animationDelay: "1.3s" }}>
              You belong here ♥
            </span>
          </div>
        </div>
      </section>

      {/* VALUES MARQUEE */}
      <section aria-label="Our values" className="-rotate-1 overflow-hidden bg-gold py-4">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap hover:[animation-play-state:paused]">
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
          {impact.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="rounded-3xl bg-cream/5 p-6 ring-1 ring-cream/10 transition hover:-translate-y-1 hover:ring-gold/50">
              <p className="font-display text-5xl font-extrabold text-gold sm:text-6xl"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="mt-2 text-sm font-medium text-cream/70">{s.label}</p>
            </Reveal>
          ))}
        </div>
        {impactIsSample && <p className="mt-4 text-xs text-cream/40">Sample figures — to be updated with confirmed numbers.</p>}
      </section>

      {/* WHO WE ARE */}
      <section className="bg-cream text-brown-ink">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <Eyebrow className="text-gold-deep">Who we are</Eyebrow>
            <p className="mt-6 font-display text-3xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
              We started with a small school fellowship, some Bibles, and a lot of honest conversations.{" "}
              <span className="text-gold-deep">Now we&rsquo;re raising a generation of purpose-driven, value-centered, confident teenagers.</span>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/about#story" variant="dark">Read our story <Arrow /></Button>
              <Button href="/about" variant="dark" className="!bg-transparent !text-brown-ink ring-2 ring-brown-ink/15 hover:!bg-brown-ink/5">About us</Button>
            </div>
          </Reveal>
          <Reveal variant="tilt" delay={150} className="relative mx-auto mt-16 w-full max-w-sm lg:mt-0">
            <div className="relative aspect-[4/5] rotate-2 overflow-hidden rounded-[2rem] shadow-2xl">
              <Image src={founder.photo} alt={`${founder.name} (${founder.known}), ${founder.role}`} fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover object-top" />
            </div>
            {/* Anchor verse speech bubble */}
            <figure className="absolute -top-24 right-0 z-10 sm:-top-10 w-60 sm:-right-8 lg:-right-14 lg:w-64">
              <div className="anim-bob">
                <div className="relative rotate-3 rounded-3xl rounded-bl-md bg-brown-ink p-5 text-cream shadow-2xl ring-4 ring-cream">
                  <span aria-hidden className="absolute -top-3 left-5 grid size-7 place-items-center rounded-full bg-gold text-brown-ink shadow-md">
                    <HeartMark className="size-3.5" />
                  </span>
                  <blockquote className="font-display text-[1.05rem] font-bold leading-snug">
                    &ldquo;{anchorVerse.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-2 text-xs font-extrabold uppercase tracking-widest text-gold">{anchorVerse.ref}</figcaption>
                  <span aria-hidden className="absolute -bottom-3 left-6 size-6 rotate-45 rounded-sm bg-brown-ink" />
                </div>
              </div>
            </figure>
            <div className="absolute -bottom-5 -left-5 -rotate-3 rounded-2xl bg-gold px-5 py-3 shadow-xl">
              <p className="font-display text-lg font-extrabold leading-tight text-brown-ink">{founder.name}</p>
              <p className="text-sm font-semibold text-brown-ink/75">&ldquo;{founder.known}&rdquo; · Founder</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
            What we <span className="text-gold">do.</span>
          </h2>
          <Button href="/programmes" variant="ghost">All programmes <Arrow /></Button>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 120} className={i === 0 ? "md:col-span-2" : ""}>
              <Link href={`/programmes/${p.slug}`} className={`group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-[2rem] p-7 shadow-black/30 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${i === 0 ? "lg:min-h-[26rem]" : ""}`}>
                <Image src={p.image} alt="" fill sizes={i === 0 ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, 50vw"} className="-z-10 object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brown-ink via-brown-ink/55 to-brown-ink/0" />
                <span className="absolute right-6 top-6 flex size-14 items-center justify-center rounded-full bg-cream/90 font-display text-xl font-extrabold text-brown-ink shadow-lg ring-4 ring-cream/25 transition group-hover:scale-110 group-hover:bg-gold">
                  0{i + 1}
                </span>
                <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brown-ink">{p.tag}</span>
                <h3 className={`mt-3 font-display font-extrabold leading-tight ${i === 0 ? "text-4xl" : "text-2xl"}`}>{p.name}</h3>
                <p className="mt-2 max-w-md text-cream/80">{p.summary}</p>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={240}>
            <Link href="/donate" className="group flex h-full min-h-80 flex-col justify-between rounded-[2rem] bg-gold p-7 text-brown-ink transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
              <HeartMark className="size-10 transition group-hover:scale-110" />
              <div>
                <h3 className="font-display text-3xl font-extrabold leading-tight">Sponsor a teen&rsquo;s next step</h3>
                <p className="mt-2 font-medium text-brown-ink/75">Scholarships, materials and mentorship — your gift goes straight to the work.</p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-brown-ink px-6 py-3 font-bold text-cream transition group-hover:bg-brown-deep">
                  Give now <Arrow />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TEEN STORIES */}
      {teenTestimonials.length > 0 && (
        <section className="bg-cream text-brown-ink">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
                Real talk from <span className="text-gold-deep">real teens.</span>
              </h2>
              <Button href="/stories" variant="dark">More stories <Arrow /></Button>
            </Reveal>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {teenTestimonials.map((t, i) => (
                <Reveal as="figure" variant="tilt" delay={i * 150} key={t.quote} className={`flex flex-col rounded-[2rem] p-8 shadow-xl transition hover:rotate-0 ${cardTones[i % 3]} ${["-rotate-2", "rotate-1", "-rotate-1"][i % 3]}`}>
                  <div className="flex items-center justify-between"><Quote className="size-9 opacity-80" />{t.sample && <SampleTag dark={i === 2} />}</div>
                  <blockquote className="mt-5 flex-1 font-display text-xl font-bold leading-snug">{t.quote}</blockquote>
                  <figcaption className="mt-6 text-sm font-semibold opacity-75">{t.who} · {t.context}</figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* UPCOMING EVENT */}
      <section className="relative isolate overflow-hidden bg-gold text-brown-ink">
        <div aria-hidden className="anim-shimmer pointer-events-none absolute inset-y-0 -z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-cream/35 to-transparent" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <Eyebrow className="text-brown-ink">Up next · {upcomingEvent.edition}</Eyebrow>
            <h2 className="mt-4 font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-8xl">
              {eventBase} <span className="text-cream">{year}</span>
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-lg font-medium leading-relaxed text-brown-ink/80">{upcomingEvent.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
              <span className="rounded-full bg-brown-ink/10 px-4 py-2">📅 {event.date}</span>
              <span className="rounded-full bg-brown-ink/10 px-4 py-2">📍 {event.venue}</span>
            </div>
            <Countdown date={event.date} />
            <div className="mt-8"><Button href="/programmes/teens-in-focus" variant="dark">Learn about Teens in Focus <Arrow /></Button></div>
            <p className="mt-6 text-sm font-semibold text-brown-ink/70">Last edition&rsquo;s theme: &ldquo;{tif2025.theme}&rdquo;</p>
          </Reveal>
        </div>
      </section>

      {/* MENTORSHIP */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal variant="zoom" className="overflow-hidden rounded-[2.5rem] bg-brown-deep ring-1 ring-cream/10">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-72 overflow-hidden">
              <Image src="/images/banners/tif25-42.webp" alt="A mentor speaking with teenagers" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover transition duration-[2s] hover:scale-105" />
            </div>
            <div className="p-8 sm:p-12">
              <Eyebrow className="text-gold">1-on-1 mentorship</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Got questions about life? Talk to a mentor.</h2>
              <ol className="mt-8 space-y-5">
                {mentorshipSteps.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={200 + i * 150} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold font-display text-lg font-extrabold text-brown-ink">{i + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-bold">{s.title}</h3>
                      <p className="mt-1 text-cream/70">{s.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              <div className="mt-9"><Button href="/mentorship">Book my session <Arrow /></Button></div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* GALLERY */}
      <section className="py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <Eyebrow className="text-gold">Moments from Teens in Focus 2025</Eyebrow>
            <h2 className="mt-4 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">Gallery</h2>
          </div>
          <Button href="/gallery" variant="ghost">Full gallery <Arrow /></Button>
        </Reveal>
        <div className="mt-10">
          <Carousel photos={galleryPicks} />
        </div>
      </section>

      {/* WAYS TO HELP */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal>
          <h2 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
            Be part of <span className="text-gold">someone&rsquo;s story.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {waysToHelp.map((w, i) => (
            <Reveal key={w.title} delay={i * 130}>
              <Link href={w.href} className={`group flex h-full flex-col gap-2 rounded-[2rem] p-5 sm:p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${cardTones[i]}`}>
                <h3 className="font-display text-4xl font-extrabold">{w.title}</h3>
                <div>
                  <p className="font-medium opacity-80">{w.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-brown-ink px-5 py-2.5 font-bold text-cream transition hover:bg-brown-deep">{w.cta} <Arrow /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        {supporterTestimonials.length > 0 && <Reveal className="mt-16"><Eyebrow className="text-gold">From our supporters</Eyebrow></Reveal>}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {supporterTestimonials.map((t, i) => (
            <Reveal as="figure" delay={i * 150} key={t.quote} className="rounded-[2rem] border-2 border-gold/60 p-8 transition hover:border-gold">
              <div className="flex items-center justify-between"><Quote className="size-9 text-gold" />{t.sample && <SampleTag dark />}</div>
              <blockquote className="mt-5 font-display text-2xl font-bold leading-snug">{t.quote}</blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-gold-light">{t.who}</figcaption>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[2rem] bg-cream/5 px-4 sm:px-8 py-5 ring-1 ring-cream/10 sm:rounded-full">
          <span className="text-sm font-semibold text-cream/60">Partners of Teens in Focus 2025</span>
          <div className="flex flex-nowrap items-center gap-3 whitespace-nowrap font-display text-[clamp(0.875rem,4.4vw,1.125rem)] font-extrabold sm:gap-6 sm:text-xl">
            {tif2025.partners.map((name) => <span key={name}>{name}</span>)}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
