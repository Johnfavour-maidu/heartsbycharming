import type { Metadata } from "next";
import { site } from "@/content/site";
import { faqs } from "@/content/involve";
import { Arrow, Chevron } from "@/components/Icons";
import { Button, Eyebrow, PageHero } from "@/components/site/ui";
import { ContactForm } from "@/components/forms/SiteForms";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Hearts by Charming by email, phone or WhatsApp.",
};

export default function ContactPage() {
  const cards = [
    { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, note: "We reply within a few days.", cta: "Send an email" },
    { label: "WhatsApp", value: site.contact.phone, href: site.contact.whatsappHref, note: "The quickest way to reach us.", cta: "Chat on WhatsApp" },
    { label: "Phone", value: site.contact.phone, href: site.contact.phoneHref, note: "Call during the day, Nigeria time.", cta: "Call us" },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let&rsquo;s <span className="text-gold">talk.</span></>} intro={<p>Questions, partnerships, mentorship requests or just saying hello — we&rsquo;d love to hear from you.</p>} />

      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-20 sm:px-8 md:grid-cols-3">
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

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal variant="zoom" className="grid gap-10 rounded-[2rem] bg-sand/60 p-6 sm:p-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Eyebrow>Send a message</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">Write to us.</h2>
            <p className="mt-3 text-brown">Fill in the form and we&rsquo;ll reply by email.</p>
          </div>
          <ContactForm />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal className="flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-brown-deep p-8 text-cream sm:p-10">
          <div>
            <p className="font-display text-2xl font-extrabold">Follow our journey</p>
            <p className="text-cream/70">Updates, highlights and behind-the-scenes from our programmes.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {site.socials.map((s) => <Button key={s.label} href={s.href} variant={s.label === "TikTok" ? "gold" : "ghost"}>{s.label}</Button>)}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8">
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
