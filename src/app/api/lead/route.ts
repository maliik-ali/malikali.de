import { site } from "@/content/site";

/**
 * Sends the forms on /redesign and /contact to Ali by email (Resend). Needs RESEND_API_KEY.
 * Without the key, or when sending fails, the form opens an email draft instead.
 * LEAD_FROM is optional: Resend's test sender may write to the address of the Resend account only, which is all we need.
 */
const FROM = process.env.LEAD_FROM || "malikali.de <onboarding@resend.dev>";

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

// Slows down one sender. Each server instance counts on its own, so this is a brake, not a wall.
const WINDOW = 10 * 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  if (hits.size > 1000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW);
  hits.set(ip, [...recent, now]);
  return recent.length >= LIMIT;
}

export async function POST(req: Request) {
  // Only our own pages may post here
  const origin = req.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== req.headers.get("host")) return fail(403, "origin");

  const raw = await req.text();
  if (raw.length > 10_000) return fail(413, "size");
  let data: Record<string, unknown>;
  try {
    data = Object(JSON.parse(raw));
  } catch {
    return fail(400, "json");
  }
  const line = (key: string, max = 200) => (typeof data[key] === "string" ? data[key].replace(/\s+/g, " ").trim().slice(0, max) : "");

  // Bots fill in the field people can't see. They get a normal answer, so they don't try again.
  if (line("company")) return Response.json({ ok: true });

  const name = line("name", 100);
  const email = line("email");
  const link = line("link", 500);
  const message = typeof data.message === "string" ? data.message.trim().slice(0, 3000) : "";
  const topic = line("topic", 60); // only the contact form asks for a topic
  if (!name || !(topic ? message : link) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return fail(400, "fields");
  if ((message.match(/https?:\/\//gi) ?? []).length > 3) return fail(400, "links");
  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return fail(429, "rate");

  const key = process.env.RESEND_API_KEY;
  if (!key) return fail(503, "not configured");

  const results = line("results", 300);
  const text = [
    ...(results ? [`Results: ${results}`, `Total: ${line("total", 40)}`, `Delivery: ${line("days", 10)} working days`] : topic ? [`Topic: ${topic}`] : [`Problem: ${line("goal")}`]),
    ...(topic ? [] : [`Product: ${line("kind")}`, `Link: ${link}`]),
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [site.email], reply_to: email, subject: `${results ? "Booking: Product Redesign" : topic ? `Contact: ${topic}` : "New request"} · ${name}`, text }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return Response.json({ ok: true });
    console.error("lead: Resend answered", res.status); // no personal data in the logs
  } catch {
    console.error("lead: Resend not reachable");
  }
  return fail(502, "send");
}
