"use client";

import { useState } from "react";

// Phase 3: front-end only. Phase 4 connects this to the mailing service.
export function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done) {
    return <p className="rounded-full bg-cream/10 px-6 py-4 font-semibold text-gold-light">Newsletter sign-up opens very soon. Until then, follow us on TikTok for updates.</p>;
  }
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input id="newsletter-email" type="email" required placeholder="you@example.com" className="flex-1 rounded-full bg-cream/10 px-6 py-4 text-cream ring-1 ring-cream/15 placeholder:text-cream/40" />
      <button type="submit" className="rounded-full bg-gold px-7 py-4 font-bold text-brown-ink hover:bg-gold-light">Subscribe</button>
    </form>
  );
}
