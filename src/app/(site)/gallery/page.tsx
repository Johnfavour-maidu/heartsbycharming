import { website, Updates } from "@/lib/website";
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

const originalHighlights = galleryHighlights.map((id) => gallery.find((g) => g.src.includes(`/${id}.webp`))!).filter(Boolean);

export default async function GalleryPage() {
  const {tif2025,copy, gallery, galleryAlbums, highlights} = await website("gallery");
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>{copy.headline} <span className="text-gold">{copy.text1}</span></>}
        intro={<p>{copy.text2}</p>}
      />

      {/* HIGHLIGHTS */}
      <section className="bg-brown-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow className="text-gold">{copy.text3}</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{copy.text4}</h2>
            </div>
            <p className="text-sm text-cream/60">{copy.text5}</p>
          </Reveal>
          <div className="mt-8">
            {highlights.length>0 && <Carousel photos={highlights} />}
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
        <GalleryGrid photos={gallery} albums={galleryAlbums} caption="Hearts by Charming" />
        <p className="mt-10 text-sm text-brown/70">Photos are shared with care. If you would like a photo of yourself or your child removed, please <a href="/contact" className="underline">contact us</a>.</p>
      </section>

      {/* BE IN THE NEXT ONE */}
      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:pb-16">
        <Reveal variant="zoom" className="relative isolate overflow-hidden rounded-[2.5rem] bg-brown-ink p-8 text-cream sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 -z-10 size-80 max-w-[max(14rem,50vw)] max-h-[max(14rem,50vw)] rounded-full bg-gold/20 blur-3xl" />
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow className="text-gold">{copy.text6}</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Want to be part of <span className="text-gold">{copy.text7}</span>
              </h2>
              <p className="mt-3 text-lg text-cream/75">{copy.text8}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/get-involved#join">Join as a teen <Arrow /></Button>
              <Button href="/get-involved#volunteer" variant="ghost">{copy.text9}</Button>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}

