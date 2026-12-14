import type { Metadata } from "next";
import { site } from "@/content/site";
import { faqs } from "@/content/involve";
import { Arrow, Chevron } from "@/components/Icons";
import { Eyebrow, PageHero } from "@/components/site/ui";
import { ContactForm } from "@/components/forms/SiteForms";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Hearts by Charming by email, phone or WhatsApp.",
};

const shortcuts = [
  ["Book a mentor", "/mentorship#book"],
  ["Volunteer or join", "/get-involved"],
  ["Partner with us", "/get-involved/partner"],
  ["Donate", "/donate"],
  ["Something else", "#message"],
] as const;

const tiktokIcon = (
  <svg viewBox="0 0 24 24" className="size-8" fill="currentColor"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.77.11V9.77a5.73 5.73 0 0 0-.77-.05 5.68 5.68 0 1 0 5.68 5.68V9.01a7.33 7.33 0 0 0 4.28 1.37V7.29a4.28 4.28 0 0 1-3.22-1.47Z" /></svg>
);
const facebookIcon = (
  <svg viewBox="0 0 24 24" className="size-8" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46H16.6V4.46A20.6 20.6 0 0 0 14.3 4.3c-2.28 0-3.8 1.39-3.8 3.94V10.5H8v3h2.5V21h3Z" /></svg>
);

const socialCards = [
  { label: "TikTok", handle: "@hbc_teens", text: "Short videos, teen tips and event moments.", href: "https://www.tiktok.com/@hbc_teens", icon: tiktokIcon, tone: "bg-brown-ink text-cream", iconTone: "bg-gold text-brown-ink", button: "bg-gold text-brown-ink" },
  { label: "Facebook", handle: "Hearts by Charming", text: "News, photos and updates for parents and supporters.", href: "https://www.facebook.com/share/1CHSDutB4a/", icon: facebookIcon, tone: "bg-gold text-brown-ink", iconTone: "bg-brown-ink text-gold", button: "bg-brown-ink text-cream" },
];

export default function ContactPage() {
  const cards = [
    { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, note: "We reply within a few days.", cta: "Send an email" },
    { label: "WhatsApp", value: site.contact.phone, href: site.contact.whatsappHref, note: "The quickest way to reach us.", cta: "Chat on WhatsApp" },
    { label: "Phone", value: site.contact.phone, href: site.contact.phoneHref, note: "Call during the day, Nigeria time.", cta: "Call us" },
  ];
  return (
    <>
      <PageHero slim eyebrow="Contact" title={<>Let&rsquo;s <span className="text-gold">talk.</span></>} intro={<p>Questions, partnerships, mentorship requests or just saying hello — we&rsquo;d love to hear from you.</p>} />

      {/* WHAT'S THIS ABOUT? */}
      <nav aria-label="Quick links" className="border-b border-brown/10 bg-sand/60">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8 [scrollbar-width:none]">
          <span className="shrink-0 pr-1 text-xs font-extrabold uppercase tracking-widest text-brown/60">What&rsquo;s this about?</span>
          {shortcuts.map(([label, href], i) => (
            <a key={label} href={href} style={{ animationDelay: `${500 + i * 90}ms` }} className="anim-rise inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-sm font-bold text-brown-ink ring-1 ring-brown/10 transition hover:bg-brown-ink hover:text-cream">
              {label} <span aria-hidden className="text-gold-deep">→</span>
            </a>
          ))}
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-12 sm:px-8 md:grid-cols-3 lg:py-14">
        {cards.map((c, i) => (
          <Reveal key={c.label} delay={i * 120} className="h-full">
          <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`group flex h-full flex-col justify-between rounded-[2rem] p-8 transition hover:-translate-y-1 ${["bg-gold", "bg-brown-ink text-cream", "bg-sand"][i]}`}>
            <Eyebrow className={i === 1 ? "text-gold" : "text-brown-ink"}>{c.label}</Eyebrow>
            <div className="mt-12">
              <p className={`font-display font-extrabold [overflow-wrap:anywhere] ${c.label === "Email" ? "text-xl" : "text-2xl"}`}>
                {c.label === "Email" ? <>{c.value.split("@")[0]}@<wbr />{c.value.split("@")[1]}</> : c.value}
              </p>
              <p className={`mt-1 text-sm ${i === 1 ? "text-cream/70" : "text-brown-ink/70"}`}>{c.note}</p>
              <span className={`mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold transition group-hover:-translate-y-0.5 ${i === 1 ? "bg-gold text-brown-ink" : "bg-brown-ink text-cream"}`}>{c.cta} <Arrow /></span>
            </div>
          </a>
          </Reveal>
        ))}
      </section>

      <section id="message" className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-12 sm:px-8 lg:pb-14">
        <Reveal variant="zoom" className="grid gap-10 rounded-[2rem] bg-sand/60 p-6 sm:p-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Eyebrow>Send a message</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">Write to us.</h2>
            <p className="mt-3 text-brown">Fill in the form and we&rsquo;ll reply by email.</p>

            <div className="mt-6 rounded-2xl bg-cream p-5 ring-1 ring-brown/10">
              <p className="font-display text-lg font-extrabold">When you&rsquo;ll hear from us</p>
              <ul className="mt-3 space-y-2 text-sm text-brown">
                <li className="flex gap-2"><span className="w-20 shrink-0 font-bold text-brown-ink">WhatsApp</span>The quickest way to reach us.</li>
                <li className="flex gap-2"><span className="w-20 shrink-0 font-bold text-brown-ink">Email</span>We reply within a few days.</li>
                <li className="flex gap-2"><span className="w-20 shrink-0 font-bold text-brown-ink">Phone</span>During the day, Nigeria time (WAT).</li>
              </ul>
            </div>

            <div role="note" className="mt-4 rounded-2xl border-2 border-red-700/30 bg-red-50 p-5 text-brown-ink">
              <p className="font-display text-lg font-extrabold text-red-800">Need help right now?</p>
              <p className="mt-1 text-sm leading-relaxed">
                This form isn&rsquo;t for emergencies. If you&rsquo;re in danger, being hurt, or thinking about hurting yourself, call{" "}
                <a href="tel:112" className="font-extrabold text-red-800 underline">112</a> (free, from any network in Nigeria) or tell a trusted adult straight away.
              </p>
            </div>
          </div>
          <ContactForm />
        </Reveal>
      </section>

      {/* FOLLOW US */}
      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:pb-14">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Follow our journey</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Stay connected.</h2>
          </div>
          <p className="max-w-sm text-brown">Updates, highlights and behind-the-scenes from our programmes and events.</p>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {socialCards.map((c, i) => (
            <Reveal key={c.label} delay={i * 120} className="h-full">
              <a href={c.href} target="_blank" rel="noopener noreferrer" className={`group flex h-full items-center gap-5 rounded-[2rem] p-6 transition hover:-translate-y-1 sm:p-7 ${c.tone}`}>
                <span aria-hidden className={`grid size-16 shrink-0 place-items-center rounded-2xl ${c.iconTone}`}>{c.icon}</span>
                <span className="flex-1">
                  <span className="block font-display text-2xl font-extrabold">{c.label}</span>
                  <span className="block text-sm font-bold opacity-80">{c.handle}</span>
                  <span className="mt-1 block text-sm opacity-75">{c.text}</span>
                </span>
                <span className={`hidden shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-bold sm:inline-flex ${c.button}`}>Follow <Arrow /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-14 sm:px-8 lg:pb-16">
        <Reveal><h2 className="font-display text-4xl font-extrabold tracking-tight">Frequently asked questions</h2></Reveal>
        <Reveal delay={120} className="mt-8 divide-y divide-brown/10 rounded-[2rem] bg-white px-6 ring-1 ring-brown/10 sm:px-8">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-extrabold">
                {f.q}
                <Chevron className="size-5 shrink-0 text-gold transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-brown">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </section>
    </>
  );
}
