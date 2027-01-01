import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/ui";
import { RegisterForm } from "@/components/account/AccountForms";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };

export default function RegisterPage() {
  return (
    <>
      <PageHero slim eyebrow="My account" title="Join Hearts by Charming." intro={<p>Create your account to register as a teen or a mentor, sign up for events and follow your journey with us. Our team reviews every new account.</p>} />
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <RegisterForm />
        <p className="mt-8 text-brown">Already have an account? <Link href="/account/sign-in" className="font-bold text-brown-ink underline">Sign in</Link></p>
      </section>
    </>
  );
}
