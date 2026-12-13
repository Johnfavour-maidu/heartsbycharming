import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero, Prose } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Privacy policy", description: "How Hearts by Charming collects, uses and protects personal information." };

// DRAFT — to be reviewed before formal registration.
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Privacy policy" intro={<p>Last updated December 2026. This is a working draft and will be updated as our services grow.</p>} />
      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <Reveal>
        <Prose>
          <p>Hearts by Charming (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what personal information we collect through this website and our programmes, how we use it, and the choices you have.</p>
          <h2>What we collect</h2>
          <p>We only collect information you choose to give us — for example when you contact us, apply to volunteer or mentor, register a teenager for a programme, subscribe to our newsletter or make a donation. This may include names, contact details, age, location, and for teenagers, a parent or guardian&rsquo;s name and phone number.</p>
          <h2>How we use it</h2>
          <p>We use your information to respond to you, run our programmes safely, match mentors and mentees, send updates you have asked for, and acknowledge donations. We never sell your information.</p>
          <h2>Children and teenagers</h2>
          <p>We collect information about teenagers under 18 only with the knowledge of a parent or guardian, and only what we need to keep them safe and run our programmes. See our safeguarding policy for more.</p>
          <h2>Photos and videos</h2>
          <p>We may share photos from our events to celebrate and tell our story. If you would like a photo of yourself or your child removed, contact us and we will remove it promptly.</p>
          <h2>Keeping information safe</h2>
          <p>Access to personal information is limited to team members who need it. We use reputable service providers to store data securely.</p>
          <h2>Your choices</h2>
          <p>You can ask us to see, correct or delete the information we hold about you, or unsubscribe from our emails at any time.</p>
          <h2>Contact</h2>
          <p>Email <a className="font-semibold text-brown-ink underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a> with any privacy questions.</p>
        </Prose>
        </Reveal>
      </section>
    </>
  );
}
