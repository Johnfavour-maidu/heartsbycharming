import type { Metadata } from "next";
import { gallery } from "@/content/gallery";
import { tif2025 } from "@/content/site";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from Teens in Focus 2025 and other Hearts by Charming programmes.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title={<>Our <span className="text-gold">gallery.</span></>} intro={<p>Moments of learning, laughter and growth from our programmes. Tap any photo to see it larger.</p>} />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Teens in Focus 2025 · {tif2025.edition}</Eyebrow>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{tif2025.date} · {tif2025.venue}</h2>
          </div>
          <p className="text-sm text-brown">{gallery.length} photos</p>
        </Reveal>
        <GalleryGrid photos={gallery} />
        <p className="mt-10 text-sm text-brown/70">Photos are shared with care. If you would like a photo of yourself or your child removed, please <a href="/contact" className="underline">contact us</a>.</p>
      </section>
      <CtaBand />
    </>
  );
}
