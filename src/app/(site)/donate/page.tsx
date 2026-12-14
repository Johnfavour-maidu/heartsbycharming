import type { Metadata } from "next";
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
        slim
        eyebrow="Donate"
        title={<>Your gift helps a teenager <span className="text-gold">find their way.</span></>}
        intro={<p>Every donation funds mentorship, learning resources, conferences and scholarships, so no young person has to navigate these years alone.</p>}
      >
        <Button href="#give">Give now <Arrow /></Button>
      </PageHero>

      {/* GIVE: impact on the left, giving on the right */}
      <section id="give" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-12 sm:px-8 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <Reveal>
            <Eyebrow>What your gift can do</Eyebrow>
            <ul className="mt-5 grid gap-3">
              {donationTiers.map((t, i) => (
                <li key={t.amount} className={`flex items-center gap-4 rounded-2xl p-4 sm:p-5 ${i === 3 ? "bg-brown-ink text-cream" : i % 2 ? "bg-sand" : "bg-gold"}`}>
                  <span className="w-28 shrink-0 font-display text-2xl font-extrabold sm:w-32 sm:text-3xl">{t.amount}</span>
                  <span className={`leading-snug ${i === 3 ? "text-cream/80" : "text-brown-ink/80"}`}>{t.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-brown/60">Example amounts. The impact of each gift may vary by programme.</p>
          </Reveal>

          <Reveal variant="zoom" delay={120} className="rounded-[2rem] bg-brown-ink p-7 text-cream sm:p-9">
            {paystackEnabled() ? (
              <>
                <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Give <span className="text-gold">securely online.</span></h2>
                <p className="mt-3 text-cream/75">Pay by card, bank transfer or USSD through Paystack. You&rsquo;ll receive an email receipt.</p>
                <div className="mt-6"><DonationForm /></div>
              </>
            ) : (
              <>
                <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Online giving <span className="text-gold">is coming soon.</span></h2>
                <p className="mt-3 text-cream/75">
                  We&rsquo;re setting up secure card and bank-transfer giving, with one-off and monthly options. Until then, contact us and our
                  finance lead will share how to give and send you an acknowledgement.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={`mailto:${site.contact.email}?subject=I%20would%20like%20to%20donate`}><HeartMark className="size-4" /> Email us to give</Button>
                  <Button href={site.contact.whatsappHref} variant="ghost">WhatsApp us</Button>
                </div>
              </>
            )}
          </Reveal>
        </div>
      </section>

      {/* WHERE IT GOES */}
      <section className="bg-sand/60">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Where your gift goes</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {programmes.map((p) => (
                <li key={p.slug}>
                  <a href={`/programmes/${p.slug}`} className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-sm font-bold text-brown-ink ring-1 ring-brown/10 transition hover:bg-brown-ink hover:text-cream">
                    <HeartMark className="size-3.5 text-gold-deep" />{p.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl text-brown">
              We are committed to transparency and responsible stewardship of every gift. Hearts by Charming is in the process of formal registration.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
