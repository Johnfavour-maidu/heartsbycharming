import type { Metadata } from "next";
import Image from "next/image";
import { site, programmes } from "@/content/site";
import { donationTiers } from "@/content/involve";
import { Arrow, HeartMark } from "@/components/Icons";
import { Button, Eyebrow, PageHero } from "@/components/site/ui";
import { DonationForm } from "@/components/forms/DonationForm";
import { paystackEnabled } from "@/lib/paystack";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Donate",
  description: "Give towards mentorship, learning resources and scholarships for teenagers through Hearts by Charming.",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title={<>Your gift helps a teenager <span className="text-gold">find their way.</span></>}
        intro={<p>Every donation funds mentorship, learning resources, conferences and scholarships for teenagers — so that no young person has to navigate these years alone.</p>}
        image="/images/banners/tif25-158.webp"
        imageAlt="Teenagers celebrating with their certificates at Teens in Focus 2025"
      >
        <Button href="#give">Give now <Arrow /></Button>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal><Eyebrow>What your gift can do</Eyebrow></Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {donationTiers.map((t, i) => (
            <Reveal variant="zoom" delay={i * 110} key={t.amount} className={`rounded-[2rem] p-8 ${i === 3 ? "bg-brown-ink text-cream" : i % 2 ? "bg-sand" : "bg-gold"}`}>
              <p className="font-display text-4xl font-extrabold">{t.amount}</p>
              <p className={`mt-3 leading-relaxed ${i === 3 ? "text-cream/75" : "text-brown-ink/80"}`}>{t.text}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-brown/60">Example amounts — the impact of each gift may vary by programme.</p>
      </section>

      <section id="give" className="scroll-mt-28 bg-brown-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
          {paystackEnabled() ? (
            <div>
              <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Give <span className="text-gold">securely online.</span></h2>
              <p className="mt-4 text-lg text-cream/75">Pay by card, bank transfer or USSD through Paystack. You&rsquo;ll receive an email receipt.</p>
              <div className="mt-8"><DonationForm /></div>
            </div>
          ) : (
          <div>
              <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Secure online giving <span className="text-gold">is coming soon.</span></h2>
              <p className="mt-5 text-lg text-cream/75">
                We&rsquo;re setting up secure card and bank-transfer giving, with one-off and monthly options. Until then, please contact
                us and our finance lead will share how to give and send you an acknowledgement.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`mailto:${site.contact.email}?subject=I%20would%20like%20to%20donate`}><HeartMark className="size-4" /> Email us to give</Button>
                <Button href={site.contact.whatsappHref} variant="ghost">WhatsApp us</Button>
              </div>
            </div>
            )}
          <Reveal variant="tilt" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src="/images/banners/tif25-136.webp" alt="Certificates of participation for Teens in Focus 2025" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal><h2 className="font-display text-4xl font-extrabold tracking-tight">Where your gift goes</h2></Reveal>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {programmes.map((p, i) => (
            <Reveal as="li" delay={(i % 3) * 90} key={p.slug} className="flex items-start gap-3 rounded-2xl bg-sand/70 p-5">
              <HeartMark className="mt-0.5 size-5 shrink-0 text-gold" />
              <div><p className="font-display font-extrabold">{p.name}</p><p className="text-sm text-brown">{p.summary}</p></div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-brown">
          We are committed to transparency and responsible stewardship of every gift. Hearts by Charming is in the process of formal
          registration.
        </p>
      </section>
    </>
  );
}
