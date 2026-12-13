import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero, Prose } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Safeguarding", description: "How Hearts by Charming keeps teenagers safe in every programme and mentorship session." };

// DRAFT — to be reviewed and adopted by the leadership team.
export default function SafeguardingPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title={<>Safeguarding <span className="text-gold">statement.</span></>} intro={<p>The safety and wellbeing of every teenager is our first responsibility.</p>} />
      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <Reveal>
        <Prose>
          <p>Hearts by Charming works with teenagers aged 13–18. We are committed to creating safe, loving environments where every young person is respected, protected and able to thrive.</p>
          <h2>Our commitments</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Every volunteer and mentor is screened, trained and agrees to our code of conduct.</li>
            <li>A parent or guardian gives consent for any teenager under 18 to take part.</li>
            <li>Mentorship sessions are arranged and approved by our team — never privately.</li>
            <li>Adults never meet a teenager alone in a private setting; online sessions use approved platforms.</li>
            <li>We collect only the personal information we need, and keep it secure.</li>
            <li>We obtain consent before sharing photos of teenagers, and remove any photo on request.</li>
          </ul>
          <h2>Raising a concern</h2>
          <p>If you are worried about the safety or wellbeing of a teenager connected with Hearts by Charming, please contact us straight away at <a className="font-semibold text-brown-ink underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or {site.contact.phone}. Every concern will be taken seriously and handled confidentially.</p>
          <p>If a young person is in immediate danger, contact the police or emergency services first.</p>
        </Prose>
        </Reveal>
      </section>
    </>
  );
}
