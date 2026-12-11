import type { Metadata } from "next";
import Image from "next/image";
import { storyMilestones, storyParagraphs, storyTitle } from "@/content/story";
import { founder } from "@/content/team";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Our story",
  description: "How Hearts by Charming began — from a personal burden and a school fellowship to Teens in Focus and beyond.",
};

export default function StoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our founding story"
        title={<>Born from a burden. <span className="text-gold">Built on love.</span></>}
        intro={<p>{storyParagraphs[0]}</p>}
        image={founder.photo}
        imageAlt={`${founder.name}, founder of Hearts by Charming`}
      />

      <section className="border-b border-brown/10 bg-sand/60">
        <ol className="mx-auto grid max-w-7xl gap-4 px-5 py-14 sm:px-8 md:grid-cols-5">
          {storyMilestones.map((m, i) => (
            <li key={m.label} className="relative rounded-3xl bg-cream p-6 shadow-sm">
              <span className="font-display text-4xl font-extrabold text-gold">0{i + 1}</span>
              <p className="mt-2 font-display text-lg font-extrabold">{m.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-brown">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <article className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>In her own words</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight">{storyTitle}</h2>
          <div className="mt-8 flex items-center gap-4">
            <div className="relative size-16 overflow-hidden rounded-full">
              <Image src={founder.photo} alt="" fill sizes="64px" className="object-cover object-top" />
            </div>
            <div>
              <p className="font-display font-extrabold">{founder.name}</p>
              <p className="text-sm text-brown">&ldquo;{founder.known}&rdquo; · {founder.role}</p>
            </div>
          </div>
        </aside>
        <div className="space-y-6 text-lg leading-relaxed text-brown">
          {storyParagraphs.slice(1).map((p, i) =>
            i === 7 ? (
              <p key={i} className="border-l-4 border-gold py-2 pl-6 font-display text-2xl font-bold leading-snug text-brown-ink">{p}</p>
            ) : (
              <p key={i}>{p}</p>
            ),
          )}
          <div className="grid gap-4 pt-6 sm:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src="/images/banners/tif25-34.webp" alt="Charming hosting Teens in Focus 2025" fill sizes="(min-width:640px) 30vw, 100vw" className="object-cover object-top" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src="/images/banners/tif25-158.webp" alt="Participants celebrating with certificates at Teens in Focus 2025" fill sizes="(min-width:640px) 30vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </article>

      <CtaBand title={<>Help us write <span className="text-cream">the next chapter.</span></>} />
    </>
  );
}
