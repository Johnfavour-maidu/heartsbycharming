import Image from "next/image";
import Link from "next/link";
import {website} from "@/lib/website";
import { CopyrightYear } from "@/components/CopyrightYear";
import { NewsletterForm } from "@/components/site/NewsletterForm";

const columns = [
  { h: "Explore", l: [["About us", "/about"], ["Programmes", "/programmes"], ["Mentorship", "/mentorship"], ["Gallery", "/gallery", "Blog", "/blog"]] },
  { h: "Get involved", l: [["Join us", "/get-involved"], ["Partner with us", "/get-involved/partner"]] },
];

const ic = "size-5";
export async function Footer(){
 const {site}=await website("home");
const contactIcons = [
  {
    label: "Email",
    href: `mailto:${site.contact.email}`,
    icon: <svg viewBox="0 0 24 24" className={ic} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
  },
  {
    label: "Call",
    href: site.contact.phoneHref,
    icon: <svg viewBox="0 0 24 24" className={ic} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" /></svg>,
  },
  {
    label: "WhatsApp",
    href: site.contact.whatsappHref,
    icon: <svg viewBox="0 0 24 24" className={ic} fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" /></svg>,
  },
  {
    label: "Facebook",
    href: site.socials.find((s) => s.label === "Facebook")?.href ?? "#",
    icon: <svg viewBox="0 0 24 24" className={ic} fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46H16.6V4.46A20.6 20.6 0 0 0 14.3 4.3c-2.28 0-3.8 1.39-3.8 3.94V10.5H8v3h2.5V21h3Z" /></svg>,
  },
  {
    label: "TikTok",
    href: site.socials.find((s) => s.label === "TikTok")?.href ?? "#",
    icon: <svg viewBox="0 0 24 24" className={ic} fill="currentColor"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.77.11V9.77a5.73 5.73 0 0 0-.77-.05 5.68 5.68 0 1 0 5.68 5.68V9.01a7.33 7.33 0 0 0 4.28 1.37V7.29a4.28 4.28 0 0 1-3.22-1.47Z" /></svg>,
  },
];


  return (
    <footer className="bg-[#1d100b] text-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-9 sm:px-8 lg:py-6 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.3fr]">
        <div className="col-span-2 lg:col-span-1">
          <Image src="/brand/logo-full-light.png" alt="Hearts by Charming" width={1405} height={616} className="h-12 w-auto lg:h-14" />
          <p className="mt-3 hidden max-w-xs text-sm text-cream/65 lg:block">Helping teens discover who they are.</p>
        </div>
        {columns.map((c) => (
          <div key={c.h}>
            <p className="font-display font-extrabold text-gold">{c.h}</p>
            <ul className="mt-3 space-y-2 text-sm text-cream/75 lg:mt-2 lg:space-y-1.5">
              {c.l.map(([label, href, label2, href2]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-gold-light">{label}</Link>
                  {label2 && href2 && (
                    <>
                      <span aria-hidden className="mx-1.5 text-cream/35">/</span>
                      <Link href={href2} className="hover:text-gold-light">{label2}</Link>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-2 lg:col-span-1">
          <p className="font-display font-extrabold text-gold"><span className="lg:hidden">Stay in touch</span><span className="hidden lg:inline">Say hi</span></p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {contactIcons.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  aria-label={c.label}
                  title={c.label}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/15 transition hover:-translate-y-0.5 hover:bg-gold hover:text-brown-ink"
                >
                  {c.icon}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4"><NewsletterForm inline /></div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1.5 px-5 py-4 text-center lg:py-3 text-xs text-cream/50 sm:flex-row sm:px-8 sm:text-sm">
          <p>© <CopyrightYear /> {site.name}<span className="hidden sm:inline"> · {site.motto}</span></p>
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

