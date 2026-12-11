import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { upcomingEvent } from "@/content/site";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-full flex-col overflow-x-clip bg-brown-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-bold focus:text-brown-ink">
        Skip to content
      </a>
      <div className="bg-gold px-4 py-2 text-center text-[13px] font-semibold text-brown-ink">
        {upcomingEvent.name} is coming soon —{" "}
        <Link href="/programmes/teens-in-focus" className="underline underline-offset-4">find out more</Link>
      </div>
      <Header />
      <main id="main" className="flex-1 bg-cream text-brown-ink">{children}</main>
      <Footer />
    </div>
  );
}
