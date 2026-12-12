import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { getSettings } from "@/lib/settings";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const { announcement } = await getSettings();
  return (
    <div className="flex min-h-full flex-col overflow-x-clip bg-brown-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-bold focus:text-brown-ink">
        Skip to content
      </a>
      <div className="bg-gold px-4 py-2 text-center text-[13px] font-semibold text-brown-ink">
        {announcement.text}
        {announcement.linkText && (
          <>
            {" — "}
            <Link href={announcement.href} className="underline underline-offset-4">{announcement.linkText}</Link>
          </>
        )}
      </div>
      <Header />
      <main id="main" className="flex-1 bg-cream text-brown-ink">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
