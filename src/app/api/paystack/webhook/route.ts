import { createHmac, timingSafeEqual } from "node:crypto";
import { confirmDonation } from "@/lib/donations";

export async function POST(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return new Response("disabled", { status: 404 });
  const body = await request.text();
  const sig = request.headers.get("x-paystack-signature") ?? "";
  const expected = createHmac("sha512", secret).update(body).digest("hex");
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return new Response("invalid signature", { status: 401 });
  }
  const event = JSON.parse(body) as { event: string; data?: { reference?: string } };
  if (event.event === "charge.success" && event.data?.reference) {
    try {
      await confirmDonation(event.data.reference);
    } catch (e) {
      console.error("webhook confirm failed", e);
    }
  }
  return new Response("ok");
}
