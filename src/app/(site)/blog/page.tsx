import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/content/blog";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Blog & resources",
  description: "Stories, event recaps and resources for teenagers, parents and supporters.",
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPage() {
  const [first, ...rest] = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero eyebrow="Blog & resources" title={<>Stories, recaps <span className="text-gold">&amp; resources.</span></>} intro={<p>For teenagers, parents, mentors and everyone who cares about the next generation.</p>} />
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal variant="zoom">
        <Link href={`/blog/${first.slug}`} className="group grid overflow-hidden rounded-[2rem] bg-brown-ink text-cream lg:grid-cols-2">
          <div className="relative min-h-72"><Image src={first.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="text-xs font-extrabold uppercase tracking-wider text-gold">{first.tag} · {fmt(first.date)}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{first.title}</h2>
            <p className="mt-3 text-cream/75">{first.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-bold text-gold-light">Read more <Arrow /></span>
          </div>
        </Link>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 120} className="h-full">
            <Link href={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-[2rem] bg-white ring-1 ring-brown/10">
              <div className="relative aspect-[16/10]"><Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="p-7">
                <p className="text-xs font-extrabold uppercase tracking-wider text-gold">{p.tag} · {fmt(p.date)}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold group-hover:text-gold">{p.title}</h3>
                <p className="mt-2 text-brown">{p.excerpt}</p>
              </div>
            </Link>
            </Reveal>
          ))}
          <Reveal delay={240} className="flex flex-col justify-center rounded-[2rem] bg-sand p-8">
            <p className="font-display text-2xl font-extrabold">More stories coming soon.</p>
            <p className="mt-2 text-brown">Subscribe to our newsletter at the bottom of the page to get new posts first.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
