import Link from "next/link";
import Image from "next/image";

export default function OptionsIndex() {
  const options = [
    { href: "/options/a", name: "Option A — Warm & Editorial", text: "Calm, elegant and trustworthy. Serif headlines, airy cream pages and arched photo frames. Speaks especially well to parents, churches and donors.", img: "/images/banners/tif25-89.webp" },
    { href: "/options/b", name: "Option B — Bold & Energetic", text: "Confident and youthful. Heavy headlines, deep brown and gold, photo collages and movement. Speaks especially well to teenagers.", img: "/images/banners/tif25-24.webp" },
  ];
  return (
    <main className="mx-auto max-w-5xl px-5 py-16">
      <Image src="/brand/logo.png" alt="Hearts by Charming" width={1308} height={501} className="h-12 w-auto" />
      <h1 className="mt-10 font-display text-4xl font-bold text-brown-deep">Home page design options</h1>
      <p className="mt-3 max-w-2xl text-brown">Two directions for the new website, built with your real photos and content. Open each on your phone and laptop, then tell us which one feels most like Hearts by Charming — or what you&rsquo;d mix from both.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {options.map((o) => (
          <Link key={o.href} href={o.href} className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-brown/10 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[16/10]"><Image src={o.img} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" /></div>
            <div className="p-6">
              <h2 className="font-display text-xl font-bold text-brown-deep">{o.name}</h2>
              <p className="mt-2 text-brown">{o.text}</p>
              <p className="mt-4 font-semibold text-gold">View design →</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
