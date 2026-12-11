import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Design options",
  robots: { index: false, follow: false },
};

export default function OptionsLayout({ children }: LayoutProps<"/options">) {
  return (
    <>
      {children}
      <nav
        aria-label="Design preview switcher"
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/85 p-1.5 text-sm font-semibold text-white shadow-2xl backdrop-blur"
      >
        <span className="hidden px-3 text-white/60 sm:inline">Design preview</span>
        <Link href="/options/a" className="rounded-full px-4 py-2 hover:bg-white/15">Option A</Link>
        <Link href="/options/b" className="rounded-full px-4 py-2 hover:bg-white/15">Option B</Link>
      </nav>
    </>
  );
}
