import {website} from "@/lib/website";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, readingTime } from "@/content/blog";
import { Arrow } from "@/components/Icons";
import { CtaBand } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const {posts}=await website("home");
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt, openGraph: { images: [p.image] } } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const {posts}=await website("home");
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const date = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <article>
        <header className="bg-brown-ink text-cream">
          <div className="mx-auto max-w-4xl px-5 pb-14 pt-14 sm:px-8">
            <Link href="/blog" className="anim-rise inline-flex items-center gap-2 text-sm font-bold text-gold-light hover:underline">← All posts</Link>
            <div className="anim-rise mt-6 flex flex-wrap items-center gap-2" style={{ animationDelay: "100ms" }}>
              <span className="text-xs font-extrabold uppercase tracking-wider text-gold">{post.tag}</span>
              <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-brown-ink">{date}</span>
              <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-brown-ink">{readingTime(post)} min read</span>
            </div>
            <h1 style={{ animationDelay: "200ms" }} className="anim-rise mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">{post.title}</h1>
            <p style={{ animationDelay: "320ms" }} className="anim-rise mt-5 text-lg text-cream/75">{post.excerpt}</p>
          </div>
        </header>
        <div className="mx-auto -mt-1 max-w-5xl px-5 sm:px-8">
          <div style={{ animationDelay: "420ms" }} className="anim-rise relative -mt-0 aspect-[16/8] overflow-hidden rounded-[2rem] shadow-2xl">
            <Image src={post.image} alt="" fill priority sizes="(min-width:1024px) 1000px, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-lg leading-relaxed text-brown sm:px-8">
          {post.body.map((b, i) =>
            b.startsWith("## ") ? (
              <Reveal key={i}><h2 className="pt-4 font-display text-3xl font-extrabold tracking-tight text-brown-ink">{b.slice(3)}</h2></Reveal>
            ) : (
              <Reveal key={i}><p>{b}</p></Reveal>
            ),
          )}
          <p className="pt-6 text-sm text-brown/70">Written by {post.author}</p>
          <Link href="/blog" className="inline-flex items-center gap-2 font-bold text-brown-ink hover:text-gold">More stories <Arrow /></Link>
        </div>
      </article>
      <CtaBand />
    </>
  );
}

