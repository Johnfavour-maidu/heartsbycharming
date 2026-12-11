import "server-only";
import { site } from "@/content/site";

// Optional email alerts via Resend. Does nothing until RESEND_API_KEY is set in Vercel.
export async function notify(subject: string, lines: [string, string][]) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const to = process.env.NOTIFY_TO || site.contact.email;
  const from = process.env.NOTIFY_FROM || "Hearts by Charming <onboarding@resend.dev>";
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const html = `<div style="font-family:Arial,sans-serif;color:#2a1811">
    <h2 style="color:#744a3b">${esc(subject)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">${lines
      .map(([k, v]) => `<tr><td style="color:#744a3b;vertical-align:top"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>
    <p><a href="${site.url}/admin">Open the admin dashboard</a></p></div>`;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, html }),
    });
  } catch (e) {
    console.error("notify failed", e);
  }
}
