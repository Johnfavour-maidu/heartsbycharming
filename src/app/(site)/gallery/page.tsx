import type { Metadata } from "next";
import { gallery, galleryAlbums, galleryHighlights } from "@/content/gallery";
import { tif2025 } from "@/content/site";
import { Carousel } from "@/components/Carousel";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { Arrow } from "@/components/Icons";
import { Button, CtaBand, Eyebrow, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from Teens in Focus 2025 and other Hearts by Charming programmes.",
};

const highlights = galleryHighlights.map((id) => gallery.find((g) => g.src.includes(`/${id}.webp`))!).filter(Boolean);

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>Our <span className="text-gold">gallery.</span></>}
        intro={<p>Moments of learning, laughter and growth from our programmes. Tap any photo to see it larger.</p>}
      />

      {/* HIGHLIGHTS */}
      <section className="bg-brown-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow className="text-gold">Highlights</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">The best of Teens in Focus 2025.</h2>
            </div>
            <p className="text-sm text-cream/60">Swipe or use the arrows</p>
          </Reveal>
          <div className="mt-8">
            <Carousel photos={highlights} />
          </div>
        </div>
      </section>

      {/* ALL PHOTOS */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Teens in Focus 2025 · {tif2025.edition}</Eyebrow>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{tif2025.date} · {tif2025.venue}</h2>
          </div>
          <p className="text-sm text-brown">{gallery.length} photos</p>
        </Reveal>
        <GalleryGrid photos={gallery} albums={galleryAlbums} caption={`Teens in Focus 2025, ${tif2025.venue.split(", ").pop()}`} />
        <p className="mt-10 text-sm text-brown/70">Photos are shared with care. If you would like a photo of yourself or your child removed, please <a href="/contact" className="underline">contact us</a>.</p>
      </section>

      {/* BE IN THE NEXT ONE */}
      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:pb-16">
        <Reveal variant="zoom" className="relative isolate overflow-hidden rounded-[2.5rem] bg-brown-ink p-8 text-cream sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 -z-10 size-80 max-w-[max(14rem,50vw)] max-h-[max(14rem,50vw)] rounded-full bg-gold/20 blur-3xl" />
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow className="text-gold">Be in the next one</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Want to be part of <span className="text-gold">Teens in Focus 2027?</span>
              </h2>
              <p className="mt-3 text-lg text-cream/75">Join our teen community to hear first when registration opens, or volunteer and help make the day happen.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/get-involved#join">Join as a teen <Arrow /></Button>
              <Button href="/get-involved#volunteer" variant="ghost">Volunteer</Button>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
