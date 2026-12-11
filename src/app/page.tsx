import Image from "next/image";
import { site, mission, values, programmes, tif2025 } from "@/content/site";

// Phase 1 holding page: introduces Hearts by Charming while the full site is built.

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Home() {
  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brown-ink text-cream/90 text-center text-sm py-2 px-4">
        <span className="hidden sm:inline">Our new website is on its way — </span>
        <a href={site.socials[1].href} className="font-semibold text-gold-light underline-offset-4 hover:underline">
          Follow our journey on TikTok
        </a>
      </div>

      <header className="absolute inset-x-0 top-9 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
          <Image src="/brand/logo-light.png" alt={site.name} width={1308} height={501} priority className="h-11 w-auto sm:h-14" />
          <a
            href={`mailto:${site.contact.email}`}
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-brown-ink shadow-lg shadow-black/20 transition hover:bg-gold-light"
          >
            Contact us
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate min-h-[92svh] overflow-hidden bg-brown-ink">
          <Image
            src="/images/banners/tif25-158.webp"
            alt="Teenagers and volunteers celebrating with certificates at Teens in Focus 2025"
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover object-[50%_35%]"
          />
          <div className="absolute inset-0 -z-10 bg-brown-ink/60 lg:bg-transparent" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brown-ink via-brown-ink/80 to-brown-ink/20" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-brown-ink/70 to-transparent" />

          <div className="mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-center px-5 pb-16 pt-36 sm:px-8">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
              Mentorship · Purpose · Faith
            </p>
            <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-cream sm:text-6xl lg:text-7xl">
              Helping teenagers discover who they are,{" "}
              <span className="text-gold">early in life.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
              Hearts by Charming is a Christian, teen-focused organisation that mentors, guides, and empowers teenagers
              to recognise their potential and embrace their purpose.
            </p>
            <p className="mt-3 font-display text-lg italic text-gold-light">{site.motto}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={site.contact.whatsappHref}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-brown-ink transition hover:bg-gold-light"
              >
                Chat with us on WhatsApp <Arrow />
              </a>
              <a
                href={site.socials[0].href}
                className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-6 py-3.5 font-semibold text-cream transition hover:bg-cream/10"
              >
                Follow on Facebook
              </a>
            </div>
          </div>
        </section>

        {/* Who we are */}
        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Who we are</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brown-deep sm:text-5xl">
              The teenage years are too important to navigate alone.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brown">{mission}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {values.map((v) => (
                <li key={v.name} className="rounded-full bg-sand px-4 py-2 text-sm font-semibold text-brown-deep">
                  {v.name}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src="/images/banners/tif25-89.webp" alt="A smiling teen participant at Teens in Focus 2025" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="mt-12 relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src="/images/banners/tif25-39.webp" alt="A teen sharing with the microphone during a session" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover object-[30%_50%]" />
            </div>
          </div>
        </section>

        {/* Programmes preview */}
        <section className="bg-brown-deep py-24 text-cream">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-light">What we do</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Seven programmes, one purpose.
            </h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {programmes.map((p, i) =>
                i === 0 ? (
                  <article
                    key={p.slug}
                    className="group relative isolate flex min-h-96 flex-col justify-end overflow-hidden rounded-3xl p-7 sm:col-span-2 lg:row-span-2"
                  >
                    <Image src={p.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brown-ink via-brown-ink/60 to-transparent" />
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">Flagship · {p.tag}</p>
                    <h3 className="mt-2 font-display text-3xl font-bold">{p.name}</h3>
                    <p className="mt-2 max-w-md leading-relaxed text-cream/85">{p.summary}</p>
                  </article>
                ) : (
                  <article
                    key={p.slug}
                    className="rounded-3xl border border-cream/10 bg-cream/[0.04] p-6 transition hover:border-gold/50 hover:bg-cream/[0.07]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">{p.tag}</p>
                    <h3 className="mt-2 font-display text-xl font-bold">{p.name}</h3>
                    <p className="mt-2 leading-relaxed text-cream/75">{p.summary}</p>
                  </article>
                ),
              )}
              <article className="flex flex-col justify-between rounded-3xl bg-gold p-7 text-brown-ink sm:col-span-2">
                <div>
                  <h3 className="font-display text-2xl font-bold">Want to support a teenager&rsquo;s journey?</h3>
                  <p className="mt-2 max-w-md text-brown-ink/80">
                    Volunteer, mentor, or partner with us. Online donations and applications are coming with our new website.
                  </p>
                </div>
                <a href={`mailto:${site.contact.email}?subject=I%20would%20like%20to%20get%20involved`} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brown-ink px-5 py-3 text-sm font-semibold text-cream transition hover:bg-brown-deep">
                  Get involved <Arrow />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Teens in Focus 2025 recap */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="grid overflow-hidden rounded-[2rem] bg-sand lg:grid-cols-2">
            <div className="relative min-h-80">
              <Image src="/images/banners/tif25-160.webp" alt="The Teens in Focus 2025 team and facilitators" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-8 sm:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Teens in Focus 2025 · {tif2025.edition}</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-brown-deep sm:text-4xl">
                &ldquo;{tif2025.theme}&rdquo;
              </h2>
              <p className="mt-5 leading-relaxed text-brown">
                Our first conference brought teenagers together for inspiring talks, practical sessions, mentorship,
                scholarships and certificates — held on {tif2025.date} at {tif2025.venue}.
              </p>
              <p className="mt-6 text-sm font-semibold text-brown-deep">In partnership with</p>
              <p className="mt-1 text-brown">{tif2025.partners.join(" · ")}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brown-ink text-cream/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
          <div>
            <Image src="/brand/logo-full-light.png" alt={site.name} width={1405} height={616} className="h-20 w-auto" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-cream">Get in touch</p>
            <ul className="mt-3 space-y-2">
              <li><a className="hover:text-gold-light" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
              <li><a className="hover:text-gold-light" href={site.contact.phoneHref}>{site.contact.phone}</a></li>
              <li>{site.contact.location}</li>
            </ul>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-cream">Follow us</p>
            <ul className="mt-3 space-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a className="hover:text-gold-light" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10 py-5 text-center text-sm text-cream/60">
          © <CopyrightYear /> {site.name}. All rights reserved.
        </div>
      </footer>
    </>
  );
}
