import Image from "next/image";
import Link from "next/link";
import { Arrow, HeartMark } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export function Eyebrow({ children, className = "text-gold-deep" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`inline-flex w-fit items-center gap-2 rounded-full border border-current/35 bg-current/5 px-4 py-1.5 font-display text-xs font-extrabold uppercase tracking-[0.18em] sm:text-sm ${className}`}>
      <HeartMark className="size-3.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function SampleTag({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${dark ? "bg-cream/10 text-cream/70" : "bg-brown-ink/10 text-brown-ink/70"}`}>
      Sample
    </span>
  );
}

type BtnProps = { href: string; children: React.ReactNode; variant?: "gold" | "cream" | "dark" | "ghost"; external?: boolean; className?: string };
const variants = {
  gold: "bg-gold text-brown-ink hover:bg-gold-light",
  cream: "bg-cream text-brown-ink hover:bg-white",
  dark: "bg-brown-ink text-cream hover:bg-brown-deep",
  ghost: "bg-cream/10 text-cream hover:bg-cream/20",
};
export function Button({ href, children, variant = "gold", external, className = "" }: BtnProps) {
  const cls = `group inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold transition hover:-translate-y-0.5 ${variants[variant]} ${className}`;
  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return <Link href={href} className={cls}>{children}</Link>;
}

export function PageHero({
  eyebrow, title, intro, image, imageAlt = "", children, compact = false, slim = false, animated = true, sticker,
}: { compact?: boolean; slim?: boolean; animated?: boolean; sticker?: React.ReactNode; eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; image?: string; imageAlt?: string; children?: React.ReactNode }) {
  const a = (ms: number) => (animated ? { className: "anim-rise", style: { animationDelay: `${ms}ms` } } : { className: "", style: undefined });
  return (
    <section className="relative isolate overflow-hidden bg-brown-ink text-cream">
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[36rem] max-w-[max(14rem,50vw)] max-h-[max(14rem,50vw)] rounded-full bg-gold/20 blur-3xl" />
      <div className={`mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 ${slim ? "pb-10 pt-8 lg:pb-12 lg:pt-10" : compact ? "pb-14 pt-10 lg:pt-14" : "pb-20 pt-14 lg:pt-20"} ${image ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}>
        <div>
          <p style={a(0).style} className={`${a(0).className} inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-1.5 text-sm font-semibold text-gold-light`}>
            <HeartMark className="size-4 text-gold" /> {eyebrow}
          </p>
          <h1 style={a(140).style} className={`${a(140).className} ${slim ? "mt-4 text-4xl sm:text-5xl lg:text-6xl" : "mt-6 text-5xl sm:text-6xl lg:text-7xl"} max-w-4xl font-display font-extrabold leading-[0.95] tracking-tight`}>{title}</h1>
          {intro && <div style={a(300).style} className={`${a(300).className} ${slim ? "mt-4" : "mt-7"} max-w-2xl text-lg leading-relaxed text-cream/75`}>{intro}</div>}
          {children && <div style={a(450).style} className={`${a(450).className} ${slim ? "mt-6" : "mt-9"} flex flex-wrap gap-3`}>{children}</div>}
        </div>
        {image && (
          <div className={`relative mx-auto w-full max-w-sm ${compact ? "lg:max-w-md" : "lg:max-w-none"} ${animated ? "anim-drop" : ""}`} style={animated ? { animationDelay: "250ms, 1.4s" } : undefined}>
          <div className={`relative w-full rotate-2 overflow-hidden rounded-[2rem] border-4 border-cream shadow-2xl ${compact ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
            <Image unoptimized={image.startsWith("https://")} src={image} alt={imageAlt} fill priority sizes="(min-width:1024px) 35vw, 90vw" className="object-cover object-top" />
          </div>
          {sticker && (
            <span className={`absolute -bottom-4 -left-3 z-10 -rotate-6 rounded-full bg-gold px-4 py-2 text-sm font-extrabold text-brown-ink shadow-lg ${animated ? "anim-pop" : ""}`} style={animated ? { animationDelay: "1s" } : undefined}>
              {sticker}
            </span>
          )}
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand({
  title = <>Be part of <span className="text-cream">someone&rsquo;s story.</span></>,
  text = "Give, volunteer, mentor or partner — every act of love helps a teenager discover their purpose.",
}: { title?: React.ReactNode; text?: string }) {
  return (
    <section className="bg-gold text-brown-ink">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-5 py-8 lg:py-6 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">{title}</h2>
          <p className="mt-3 max-w-xl text-lg font-medium text-brown-ink/80">{text}</p>
        </Reveal>
        <Reveal variant="zoom" delay={150} className="flex flex-wrap gap-3 lg:justify-end">
          <Button href="/donate" variant="dark"><HeartMark className="size-4" /> Donate</Button>
          <Button href="/get-involved" variant="cream">Get involved <Arrow /></Button>
        </Reveal>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="space-y-5 text-lg leading-relaxed text-brown [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-brown-ink">{children}</div>;
}
