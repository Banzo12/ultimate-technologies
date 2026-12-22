import { NextResponse } from "next/server";

export const runtime = "nodejs";
const hits = new Map<string, number[]>(); // basic per-IP rate limit (per server instance)
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (b.company_site) return NextResponse.json({ ok: true }); // honeypot: bots fill this hidden field

  const f = (k: string, max = 200) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const d = { Name: f("name"), Business: f("business"), Email: f("email"), Phone: f("phone", 40), Service: f("service"), Package: f("package"), Budget: f("budget"), Project: f("message", 3000) };
  if (!d.Name || !d.Service || d.Project.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.Email))
    return NextResponse.json({ error: "Please complete the required fields with valid details." }, { status: 400 });

  const key = process.env.RESEND_API_KEY, to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL || "Ultimate Technologies <onboarding@resend.dev>";
  if (!key || !to) {
    console.error("Enquiry form not configured: set RESEND_API_KEY and ENQUIRY_TO_EMAIL");
    return NextResponse.json({ error: "Enquiries are temporarily unavailable. Please contact us directly." }, { status: 503 });
  }
  const html = `<h2>New enquiry</h2><table cellpadding="6">${Object.entries(d).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v || "-").replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: d.Email, subject: `New enquiry: ${d.Service} - ${d.Name}`, html }),
  });
  if (!r.ok) {
    console.error("Resend error", r.status, await r.text());
    return NextResponse.json({ error: "We could not send your enquiry. Please try again or contact us directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
