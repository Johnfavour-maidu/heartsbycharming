import {website} from "@/lib/website";
import type { Metadata } from "next";
import { blogTopics, posts, readingTime } from "@/content/blog";
import { BlogBrowser } from "@/components/site/BlogBrowser";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { HeartMark } from "@/components/Icons";
import { Eyebrow, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Blog & resources",
  description: "Stories, tips and free resources for teenagers, parents and supporters.",
};

const resources = [
  {
    file: "/resources/my-goals-worksheet.pdf",
    who: "For teens",
    title: "My goals worksheet",
    text: "A one-page worksheet to discover your strengths, set a 3-month goal and plan small steps.",
    tone: "bg-gold text-brown-ink",
    button: "bg-brown-ink text-cream",
  },
  {
    file: "/resources/conversation-starters-for-parents.pdf",
    who: "For parents",
    title: "20 conversation starters",
    text: "Questions to help you connect with your teenager, from everyday life to dreams, friends and faith.",
    tone: "bg-brown-ink text-cream",
    button: "bg-gold text-brown-ink",
  },
];

export default async function BlogPage() {
  const {posts}=await website("home");
  const cards = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, date: p.date, tag: p.tag, image: p.image, author: p.author, minutes: readingTime(p) }));

  return (
    <>
      <PageHero
        slim
        eyebrow="Blog & resources"
        title={<>Stories, tips <span className="text-gold">&amp; resources.</span></>}
        intro={<p>For teenagers, parents, mentors and everyone who cares about the next generation.</p>}
      />

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
        <BlogBrowser
          posts={cards}
          topics={blogTopics}
          extra={
            <div className="grid h-full items-center gap-6 rounded-[2rem] bg-brown-deep p-7 text-cream sm:p-9 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-gold"><HeartMark className="size-4" /> Never miss a post</p>
                <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">Get new posts and free resources in your inbox.</h3>
                <p className="mt-2 text-sm text-cream/70">Once a month at most. No spam, unsubscribe any time.</p>
              </div>
              <NewsletterForm source="blog" />
            </div>
          }
        />
      </section>

      {/* FREE RESOURCES */}
      <section id="resources" className="scroll-mt-24 bg-sand/60">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Free resources</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Download, print and use.</h2>
            </div>
            <p className="max-w-sm text-brown">One-page PDFs you can print or share. Free for teens, parents, schools and churches.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {resources.map((r, i) => (
              <Reveal key={r.file} delay={i * 120} className="h-full">
                <a href={r.file} download className={`group flex h-full flex-col justify-between gap-6 rounded-[2rem] p-7 transition hover:-translate-y-1 sm:p-8 ${r.tone}`}>
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full bg-cream/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider ring-1 ring-current/20">{r.who}</span>
                    <span className="rounded-full bg-cream/20 px-3 py-1 text-xs font-bold">PDF · 1 page</span>
                  </div>
                  <div>
                    <h3 className="font-display text-3xl font-extrabold">{r.title}</h3>
                    <p className="mt-2 opacity-80">{r.text}</p>
                    <span className={`mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold transition group-hover:-translate-y-0.5 ${r.button}`}>
                      <svg viewBox="0 0 24 24" aria-hidden className="size-4 transition group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>
                      Download free
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

