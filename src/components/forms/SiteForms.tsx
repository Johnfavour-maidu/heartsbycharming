"use client";

import Link from "next/link";
import { submitForm } from "@/app/actions/forms";
import { mentorshipTopics } from "@/content/involve";
import { Form } from "./Form";
import { Choices, Consent, Input, Row, Select, Textarea } from "./Fields";

export function MentorshipForm() {
  return (
    <Form action={submitForm.bind(null, "mentorship")} submitLabel="Request my session" successTitle="Request received!">
      <Row>
        <Input name="firstName" label="Your first name" required autoComplete="given-name" />
        <Select name="age" label="Your age" required options={["13", "14", "15", "16", "17", "18"]} />
      </Row>
      <Choices name="topic" label="What would you like to talk about?" required options={[...mentorshipTopics, "Something else"]} />
      <Textarea name="details" label="Tell us a little more" hint="Optional — share as much or as little as you like." rows={3} />
      <Row>
        <Select name="format" label="How would you like to meet?" required options={["Online", "In person", "Either"]} />
        <Input name="availability" label="When are you usually free?" hint="e.g. Saturday afternoons" />
      </Row>
      <Input name="teenPhone" label="Your phone or WhatsApp number" hint="Optional" type="tel" autoComplete="tel" />
      <div className="rounded-2xl bg-sand/70 p-5">
        <p className="mb-4 font-display text-lg font-extrabold">Parent or guardian</p>
        <Row>
          <Input name="guardianName" label="Parent/guardian's name" required />
          <Input name="guardianPhone" label="Parent/guardian's phone" required type="tel" />
        </Row>
        <div className="mt-4">
          <Consent name="guardianConsent">My parent or guardian knows I am requesting a mentorship session and agrees to be contacted by Hearts by Charming.</Consent>
        </div>
      </div>
    </Form>
  );
}

export function VolunteerForm() {
  return (
    <Form action={submitForm.bind(null, "volunteer")} submitLabel="Send my application" successTitle="Thank you!" dark>
      <Row>
        <Input name="fullName" label="Full name" required autoComplete="name" />
        <Input name="location" label="City / country" required />
      </Row>
      <Row>
        <Input name="email" label="Email" required type="email" autoComplete="email" />
        <Input name="phone" label="Phone (WhatsApp preferred)" required type="tel" autoComplete="tel" />
      </Row>
      <Choices name="areas" label="Where would you like to help?" required multiple options={["Event support", "Facilitation", "Media & design", "Outreach", "Admin & finance", "Partnerships", "Anywhere needed"]} />
      <Input name="availability" label="Your availability" hint="e.g. weekends, specific months" />
      <Textarea name="why" label="Why would you like to volunteer with us?" required />
      <Consent name="safeguardingConsent">I agree to follow Hearts by Charming&rsquo;s <Link href="/safeguarding" className="underline">safeguarding guidelines</Link>.</Consent>
    </Form>
  );
}

export function PartnerForm() {
  return (
    <Form action={submitForm.bind(null, "partner")} submitLabel="Start the conversation" successTitle="Thank you!" dark>
      <Row>
        <Input name="organisation" label="Organisation" required autoComplete="organization" />
        <Select name="orgType" label="Type of organisation" required options={["Church", "School", "Business", "NGO / Foundation", "Individual", "Other"]} />
      </Row>
      <Row>
        <Input name="contactName" label="Your name" required autoComplete="name" />
        <Input name="email" label="Email" required type="email" autoComplete="email" />
      </Row>
      <Input name="phone" label="Phone" required type="tel" autoComplete="tel" />
      <Choices name="interest" label="How would you like to partner?" required multiple options={["Sponsor a programme", "Fund scholarships", "Host a school outreach", "In-kind support", "Co-create content", "Something else"]} />
      <Textarea name="message" label="Tell us more" hint="Optional" />
    </Form>
  );
}

export function MentorForm() {
  return (
    <Form action={submitForm.bind(null, "mentor")} submitLabel="Submit my interest" successTitle="Application received!" dark>
      <Row>
        <Input name="fullName" label="Full name" required autoComplete="name" />
        <Input name="location" label="City / country" required />
      </Row>
      <Row>
        <Input name="email" label="Email" required type="email" autoComplete="email" />
        <Input name="phone" label="Phone (WhatsApp preferred)" required type="tel" autoComplete="tel" />
      </Row>
      <Row>
        <Input name="role" label="Current role or area of expertise" required />
        <Select name="experience" label="Years of experience" required options={["Less than 2 years", "2–5 years", "6–10 years", "10+ years"]} />
      </Row>
      <Textarea name="why" label="Why do you want to mentor?" required hint="3–5 lines is perfect." />
      <Choices name="audience" label="Who would you like to mentor?" required multiple options={["Teenagers", "Young adults", "Children"]} />
      <Row>
        <Select name="frequency" label="How often can you commit?" required options={["Monthly", "Bi-weekly", "Weekly"]} />
        <Select name="format" label="Preferred format" required options={["Virtual", "Physical", "Both"]} />
      </Row>
      <Consent name="contactConsent">I agree to be contacted by Hearts by Charming about this application.</Consent>
      <Consent name="valuesConsent">I agree to uphold the organisation&rsquo;s Christian values, mentorship guidelines and <Link href="/safeguarding" className="underline">safeguarding policy</Link>.</Consent>
    </Form>
  );
}

export function JoinForm() {
  return (
    <Form action={submitForm.bind(null, "join")} submitLabel="Join the community" successTitle="Welcome!" dark>
      <Row>
        <Input name="fullName" label="Your full name" required autoComplete="name" />
        <Select name="ageRange" label="Your age" required options={["13–15", "16–18"]} />
      </Row>
      <Row>
        <Input name="location" label="City / country" required />
        <Input name="phone" label="Your WhatsApp number" hint="Optional" type="tel" autoComplete="tel" />
      </Row>
      <Choices name="interests" label="What would you like support with?" required multiple options={["Confidence & self-esteem", "Life skills", "Purpose & goals", "Relationships", "Leadership", "Faith"]} />
      <Textarea name="why" label="Why do you want to join?" hint="Optional — 1 or 2 lines." rows={2} />
      <div className="rounded-2xl bg-cream/5 p-5 ring-1 ring-cream/10">
        <p className="mb-4 font-display text-lg font-extrabold">Parent or guardian (required)</p>
        <Row>
          <Input name="guardianName" label="Parent/guardian's name" required />
          <Input name="guardianPhone" label="Parent/guardian's phone" required type="tel" />
        </Row>
        <div className="mt-4"><Consent name="guardianConsent">My parent or guardian knows I am joining and agrees to be contacted.</Consent></div>
      </div>
      <Consent name="rulesConsent">I will follow the community rules and be respectful to everyone.</Consent>
      <Consent name="safeSpaceConsent">I understand this is a safe, supportive space for every teenager.</Consent>
    </Form>
  );
}

export function StoryForm() {
  return (
    <Form action={submitForm.bind(null, "story")} submitLabel="Share my story" successTitle="Thank you for sharing!" dark>
      <Row>
        <Input name="name" label="Your name" required autoComplete="name" />
        <Select name="role" label="I am a…" required options={["Teen", "Parent / guardian", "Volunteer", "Mentor", "Partner / sponsor", "Other"]} />
      </Row>
      <Textarea name="story" label="Your story" required rows={5} hint="What changed for you or your teen? A few sentences is perfect." />
      <Row>
        <Input name="email" label="Email" type="email" autoComplete="email" hint="Email or phone, so we can say thank you" />
        <Input name="phone" label="Phone / WhatsApp" type="tel" autoComplete="tel" />
      </Row>
      <Row>
        <Input name="location" label="City" hint="Optional" />
        <Select name="showName" label="How should we credit you?" required options={["Full name", "First name only", "Anonymous"]} />
      </Row>
      <Consent name="publishConsent">
        I&rsquo;m happy for Hearts by Charming to share my story on its website and social media, and to shorten it lightly if needed.
      </Consent>
      <Consent name="guardianConsent">
        <strong>Teens:</strong> my parent or guardian knows I&rsquo;m sharing this and agrees.
      </Consent>
    </Form>
  );
}

export function ContactForm() {
  return (
    <Form action={submitForm.bind(null, "contact")} submitLabel="Send message" successTitle="Message sent!">
      <Row>
        <Input name="name" label="Your name" required autoComplete="name" />
        <Input name="email" label="Email" required type="email" autoComplete="email" />
      </Row>
      <Row>
        <Input name="phone" label="Phone" hint="Optional" type="tel" autoComplete="tel" />
        <Select name="subject" label="What's it about?" required options={["General question", "Mentorship", "Volunteering", "Partnership / sponsorship", "Donations", "Media / press", "Other"]} />
      </Row>
      <Textarea name="message" label="Message" required rows={5} />
    </Form>
  );
}
