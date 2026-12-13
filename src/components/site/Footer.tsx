import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { CopyrightYear } from "@/components/CopyrightYear";
import { NewsletterForm } from "@/components/site/NewsletterForm";

const columns = [
  { h: "Explore", l: [["About us", "/about"], ["Our story", "/about#story"], ["Programmes", "/programmes"], ["Mentorship", "/mentorship"], ["Gallery", "/gallery"], ["Blog", "/blog"]] },
  { h: "Get involved", l: [["Donate", "/donate"], ["Volunteer", "/get-involved#volunteer"], ["Partner with us", "/get-involved/partner"], ["Become a mentor", "/get-involved#mentor"], ["Join as a teen", "/get-involved#join"]] },
];

export function Footer() {
  return (
    <footer className="bg-[#1d100b] text-cream">
      <div className="border-b border-cream/10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Don&rsquo;t miss a thing.</h2>
            <p className="mt-2 text-cream/70">Events, stories and opportunities — once a month, no spam.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image src="/brand/logo-full-light.png" alt="Hearts by Charming" width={1405} height={616} className="h-20 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">
            A Christian, teen-focused organisation mentoring teenagers to discover their identity, potential and purpose.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.h}>
            <p className="font-display font-extrabold text-gold">{c.h}</p>
            <ul className="mt-3 space-y-2 text-sm text-cream/75">
              {c.l.map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-gold-light">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="font-display font-extrabold text-gold">Say hi</p>
          <ul className="mt-3 space-y-2 text-sm text-cream/75">
            <li><a href={`mailto:${site.contact.email}`} className="break-all hover:text-gold-light">{site.contact.email}</a></li>
            <li><a href={site.contact.phoneHref} className="hover:text-gold-light">{site.contact.phone}</a></li>
            <li><a href={site.contact.whatsappHref} className="hover:text-gold-light" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            {site.socials.map((s) => (
              <li key={s.label}><a href={s.href} className="hover:text-gold-light" target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-cream/50 sm:flex-row sm:px-8">
          <p>© <CopyrightYear /> {site.name} · {site.motto}</p>
          <p className="flex gap-5">
            <Link href="/privacy" className="hover:text-gold-light">Privacy</Link>
            <Link href="/safeguarding" className="hover:text-gold-light">Safeguarding</Link>
            <Link href="/contact" className="hover:text-gold-light">Contact</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
