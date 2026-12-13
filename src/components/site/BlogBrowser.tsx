"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Arrow } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export type PostCard = { slug: string; title: string; excerpt: string; date: string; tag: string; image: string; author: string; minutes: number };

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function Meta({ p, light = false }: { p: PostCard; light?: boolean }) {
  return (
    <p className={`text-xs font-bold ${light ? "text-cream/60" : "text-brown/70"}`}>
      {fmt(p.date)} · {p.minutes} min read · {p.author}
    </p>
  );
}

export function BlogBrowser({ posts, topics, extra }: { posts: PostCard[]; topics: readonly string[]; extra?: ReactNode }) {
  const [topic, setTopic] = useState("All");
  const list = topic === "All" ? posts : posts.filter((p) => p.tag === topic);
  const [first, ...rest] = list;
  const used = ["All", ...topics.filter((t) => posts.some((p) => p.tag === t))];

  return (
    <>
      <div role="tablist" aria-label="Blog topics" className="mb-8 flex flex-wrap gap-2">
        {used.map((t) => {
          const n = t === "All" ? posts.length : posts.filter((p) => p.tag === t).length;
          const on = t === topic;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTopic(t)}
              className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${on ? "bg-brown-ink text-cream" : "bg-sand/70 text-brown-ink ring-1 ring-brown/10 hover:bg-sand"}`}
            >
              {t} <span className={on ? "text-gold" : "text-brown/60"}>{n}</span>
            </button>
          );
        })}
      </div>

      <div key={topic}>
        {first && (
          <Reveal variant="zoom">
            <Link href={`/blog/${first.slug}`} className="group grid overflow-hidden rounded-[2rem] bg-brown-ink text-cream lg:grid-cols-2">
              <div className="relative min-h-72">
                <Image src={first.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-xs font-extrabold uppercase tracking-wider text-gold">{first.tag}</p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{first.title}</h2>
                <p className="mt-3 text-cream/75">{first.excerpt}</p>
                <div className="mt-4"><Meta p={first} light /></div>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-gold-light">Read more <Arrow /></span>
              </div>
            </Link>
          </Reveal>
        )}
        {(rest.length > 0 || extra) && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 120} className="h-full">
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-brown/10">
                  <div className="relative aspect-[16/10]">
                    <Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-brown-ink shadow">{p.tag}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-2xl font-extrabold leading-tight group-hover:text-gold-deep">{p.title}</h3>
                    <p className="mt-2 flex-1 text-brown">{p.excerpt}</p>
                    <div className="mt-4"><Meta p={p} /></div>
                  </div>
                </Link>
              </Reveal>
            ))}
            {extra && <Reveal delay={120} className="h-full md:col-span-2 lg:col-span-3">{extra}</Reveal>}
          </div>
        )}
      </div>
    </>
  );
}
