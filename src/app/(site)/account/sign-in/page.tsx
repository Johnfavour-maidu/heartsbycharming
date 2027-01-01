import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/ui";
import { SignInForm } from "@/components/account/AccountForms";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function SignInPage() {
  return (
    <>
      <PageHero slim eyebrow="My account" title="Welcome back." intro={<p>Teens and mentors: sign in to see your registration, upcoming events and your mentor match.</p>} />
      <section className="mx-auto max-w-xl px-5 py-14 sm:px-8">
        <SignInForm />
        <p className="mt-8 text-brown">New here? <Link href="/account/register" className="font-bold text-brown-ink underline">Create an account</Link></p>
        <p className="mt-2 text-sm text-brown/80">Forgotten your password? Message us on WhatsApp and we&rsquo;ll help you reset it.</p>
      </section>
    </>
  );
}
