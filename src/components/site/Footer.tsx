import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { CopyrightYear } from "@/components/CopyrightYear";
import { NewsletterForm } from "@/components/site/NewsletterForm";

const links: [string, string][] = [
  ["About", "/about"],
  ["Programmes", "/programmes"],
  ["Mentorship", "/mentorship"],
  ["Get involved", "/get-involved"],
  ["Donate", "/donate"],
  ["Contact", "/contact"],
];

const icons: Record<string, React.ReactNode> = {
  Facebook: <path d="M14 8h2.5V5H14c-2.2 0-3.5 1.4-3.5 3.6V10H8v3h2.5v7h3v-7H16l.5-3h-3V8.8c0-.5.2-.8.5-.8Z" />,
  TikTok: <path d="M15.5 4c.3 2 1.6 3.3 3.5 3.5v2.8c-1.3 0-2.5-.4-3.5-1.1v5.3a5 5 0 1 1-5-5h.4v2.9a2.2 2.2 0 1 0 1.8 2.1V4h2.8Z" />,
  WhatsApp: <path d="M12 3.5a8.4 8.4 0 0 0-7.2 12.8L3.7 20.5l4.3-1.1A8.4 8.4 0 1 0 12 3.5Zm4.9 11.8c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1a14 14 0 0 1-1.4-.5 11 11 0 0 1-4.3-3.8c-.3-.4-.9-1.3-.9-2.4 0-1.2.6-1.7.8-2 .2-.2.5-.3.6-.3h.5c.1 0 .3 0 .5.4l.7 1.7c.1.1.1.3 0 .4l-.3.5-.4.4c-.1.1-.2.3-.1.5.2.3.7 1.1 1.4 1.8 1 .9 1.8 1.1 2 1.2.3.1.4.1.6-.1l.8-1c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.3Z" />,
};

export function Footer() {
  const socials = [...site.socials, { label: "WhatsApp", href: site.contact.whatsappHref }];
  return (
    <footer className="bg-[#1d100b] text-cream">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between">
          <Link href="/" aria-label="Hearts by Charming home" className="shrink-0">
            <Image src="/brand/logo-light.png" alt="Hearts by Charming" width={1308} height={501} className="h-9 w-auto" />
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-cream/80">
              {links.map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-gold-light">{label}</Link></li>
              ))}
            </ul>
          </nav>
          <ul className="flex gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex size-10 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-gold hover:text-brown-ink">
                  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>{icons[s.label]}</svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 border-t border-cream/10 pt-6 lg:flex-row lg:justify-between">
          <p className="font-display text-sm font-bold text-cream/90">Get monthly updates</p>
          <div className="w-full max-w-md"><NewsletterForm compact /></div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-cream/10 pt-5 text-xs text-cream/50 sm:flex-row">
          <p>© <CopyrightYear /> {site.name}</p>
          <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="hover:text-gold-light">Privacy</Link>
            <Link href="/safeguarding" className="hover:text-gold-light">Safeguarding</Link>
            <a href={`mailto:${site.contact.email}`} className="hover:text-gold-light">{site.contact.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
