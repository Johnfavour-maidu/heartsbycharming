import type { Metadata } from "next";
import { mission, vision, values, site } from "@/content/site";
import { HeartMark } from "@/components/Icons";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Mission, vision & values",
  description: "The mission, vision, motto and seven core values that guide Hearts by Charming.",
};

export default function MissionPage() {
  return (
    <>
      <PageHero eyebrow="What guides us" title={<>Mission, vision <span className="text-gold">&amp; values.</span></>} intro={<p>Everything we do flows from a clear mission, a bold vision and seven values we hold close.</p>} />

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-gold p-8 sm:p-12">
          <Eyebrow className="text-brown-ink">Mission</Eyebrow>
          <p className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl">{mission}</p>
        </div>
        <div className="rounded-[2rem] bg-brown-ink p-8 text-cream sm:p-12">
          <Eyebrow className="text-gold">Vision</Eyebrow>
          <p className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl">{vision}</p>
        </div>
        <div className="rounded-[2rem] bg-sand p-8 text-center sm:p-12 lg:col-span-2">
          <Eyebrow>Motto</Eyebrow>
          <p className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">{site.motto}</p>
        </div>
      </section>

      <section className="bg-brown-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <h2 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">Our core <span className="text-gold">values.</span></h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.name} className={`flex flex-col justify-between rounded-[2rem] p-7 ${i % 3 === 0 ? "bg-gold text-brown-ink" : "bg-cream/5 ring-1 ring-cream/10"}`}>
                <HeartMark className={`size-8 ${i % 3 === 0 ? "" : "text-gold"}`} />
                <div className="mt-10">
                  <h3 className="font-display text-3xl font-extrabold">{v.name}</h3>
                  <p className={`mt-2 leading-relaxed ${i % 3 === 0 ? "text-brown-ink/80" : "text-cream/70"}`}>{v.text}</p>
                </div>
              </div>
            ))}
            <div className="flex flex-col justify-end rounded-[2rem] bg-cream p-7 text-brown-ink">
              <p className="font-display text-2xl font-extrabold leading-tight">Rooted in faith. Open to every teenager.</p>
              <p className="mt-2 text-brown">We are a Christian organisation, and we welcome every teenager regardless of background or beliefs.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
