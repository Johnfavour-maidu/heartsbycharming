import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-brown-ink px-5 text-center text-cream">
      <p className="font-display text-8xl font-extrabold text-gold">404</p>
      <h1 className="mt-4 font-display text-4xl font-extrabold">This page wandered off.</h1>
      <p className="mt-3 max-w-md text-cream/70">The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
      <Link href="/" className="mt-8 rounded-full bg-gold px-7 py-4 font-bold text-brown-ink hover:bg-gold-light">Back to home</Link>
    </main>
  );
}
