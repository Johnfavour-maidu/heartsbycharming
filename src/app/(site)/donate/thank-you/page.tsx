import type { Metadata } from "next";
import { Suspense } from "react";
import { confirmDonation } from "@/lib/donations";
import { paystackEnabled } from "@/lib/paystack";
import { HeartMark } from "@/components/Icons";
import { Button } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

async function Result({ searchParams }: { searchParams: Promise<{ reference?: string; trxref?: string }> }) {
  const sp = await searchParams;
  const reference = sp.reference ?? sp.trxref ?? "";
  let status: "success" | "pending" | "failed" = "failed";
  let amount = 0;
  if (paystackEnabled() && reference) {
    try {
      const d = await confirmDonation(reference);
      if (d?.status === "success") { status = "success"; amount = d.amount; }
      else if (d && ["pending", "ongoing", "processing", "queued"].includes(d.status)) status = "pending";
    } catch (e) {
      console.error(e);
      status = "pending";
    }
  }
  const copy = {
    success: { title: "Thank you for your gift!", text: `Your donation of ₦${amount.toLocaleString("en-NG")} has been received. Paystack will email you a receipt. Your generosity helps a teenager discover their purpose.` },
    pending: { title: "Your payment is processing", text: "We haven't received confirmation yet. If money left your account, please don't pay again — it will show up shortly, and you'll get a receipt by email." },
    failed: { title: "The payment didn't go through", text: "No money was taken. You can try again, or contact us and we'll help." },
  }[status];
  return (
    <div className="anim-rise mx-auto max-w-2xl rounded-[2.5rem] bg-white p-10 text-center ring-1 ring-brown/10">
      <HeartMark className={`anim-pop mx-auto size-14 ${status === "success" ? "text-gold" : "text-brown/40"}`} />
      <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight">{copy.title}</h1>
      <p className="mt-4 text-lg text-brown">{copy.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {status === "success" ? <Button href="/" variant="dark">Back to home</Button> : <Button href="/donate#give">Try again</Button>}
        <Button href="/contact" variant="dark">Contact us</Button>
      </div>
    </div>
  );
}

export default function ThankYou({ searchParams }: PageProps<"/donate/thank-you">) {
  return (
    <section className="px-5 py-24 sm:px-8">
      <Suspense fallback={<p className="text-center text-brown">Confirming your payment…</p>}>
        <Result searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
