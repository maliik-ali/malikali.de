import { after } from "next/server";
import { site } from "@/content/site";
import { tr } from "@/lib/i18n";

/**
 * Sends the forms on the service pages and /contact to Ali by email (Resend). Needs RESEND_API_KEY.
 * Without the key, or when sending fails, the form opens an email draft instead.
 * The sender talks as malikali.de, which is verified at Resend. Its test sender is the backup:
 * it reaches only the address of the Resend account, so Ali still gets the request if the domain ever fails.
 */
const FROM = "Malik Ali <hello@malikali.de>";
const BACKUP_FROM = "malikali.de <onboarding@resend.dev>";
/** Straight to Ali's Gmail, not through the forwarding of site.email. The backup sender reaches only this address. */
const INBOX = "hello.malikali@gmail.com";

type Mail = { from: string; to: string[]; reply_to: string; subject: string; text: string };
async function send(key: string, mail: Mail) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(mail),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("lead: Resend answered", res.status); // no personal data in the logs
    return res.ok;
  } catch {
    console.error("lead: Resend not reachable");
    return false;
  }
}

/** Tells the sender that the request arrived. Repeats nothing they typed, so nobody can use the form to send their own text to others. */
function confirmation(email: string, lang: "en" | "de", booked: boolean): Mail {
  const t = tr(lang);
  return {
    from: FROM,
    to: [email],
    reply_to: site.email,
    subject: t("Your request has arrived", "Ihre Anfrage ist angekommen"),
    text: [
      t("Hello,", "Guten Tag,"),
      t("thank you for your message. It has arrived, and I will read it myself.", "vielen Dank für Ihre Nachricht. Sie ist angekommen, und ich lese sie selbst."),
      ...(booked ? [t("Next, you get the invoice and a short form by email. You have not paid anything yet.", "Als Nächstes erhalten Sie die Rechnung und ein kurzes Formular per E-Mail. Sie haben noch nichts bezahlt.")] : []),
      t("I reply within 24 hours, Monday to Friday, Germany time. Want to add something? Just reply to this email.", "Ich antworte innerhalb von 24 Stunden, Montag bis Freitag. Möchten Sie etwas ergänzen? Antworten Sie einfach auf diese E-Mail."),
      t("Best regards,\nMalik Ali\nSenior Product Designer\nhttps://malikali.de", "Viele Grüße\nMalik Ali\nSenior Product Designer\nhttps://malikali.de"),
      t("You did not write to me? Then someone entered your address by mistake, and you can ignore this email.", "Sie haben mir nicht geschrieben? Dann hat jemand Ihre Adresse versehentlich eingetragen, und Sie können diese E-Mail ignorieren."),
    ].join("\n\n"),
  };
}

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

// Slows down one sender, and how often one address gets a confirmation. Each server instance counts on its own, so this is a brake, not a wall.
const WINDOW = 10 * 60_000;
const LIMIT = 5;
/** Confirmations to all addresses together per window. Above it Ali still gets the request, only the automatic reply is left out. */
const CONFIRMATIONS = 10;
const hits = new Map<string, number[]>();
function tooMany(who: string, limit = LIMIT) {
  const now = Date.now();
  // Forget only what has run out, so a flood of new senders can't reset the counts of the others
  if (hits.size > 1000) for (const [key, times] of hits) if (now - times[times.length - 1] >= WINDOW) hits.delete(key);
  const recent = (hits.get(who) ?? []).filter((time) => now - time < WINDOW);
  hits.set(who, [...recent, now]);
  return recent.length >= limit;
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
  const service = line("service", 60); // only the service pages send it
  const text = [
    ...(service ? [`Service: ${service}`] : []),
    ...(results ? [`Results: ${results}`, `Total: ${line("total", 40)}`, `Delivery: ${line("days", 10)} working days`] : topic ? [`Topic: ${topic}`] : [`Problem: ${line("goal")}`]),
    ...(topic ? [] : [`Product: ${line("kind")}`, `Link: ${link}`]),
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");

  const lead = { to: [INBOX], reply_to: email, subject: `${results ? `Booking: ${service}` : topic ? `Contact: ${topic}` : `New request: ${service}`} · ${name}`, text };
  if (await send(key, { from: FROM, ...lead })) {
    if (!tooMany(email.toLowerCase(), 1) && !tooMany("all confirmations", CONFIRMATIONS)) after(() => send(key, confirmation(email, data.lang === "de" ? "de" : "en", results !== "")));
    return Response.json({ ok: true });
  }
  return (await send(key, { from: BACKUP_FROM, ...lead })) ? Response.json({ ok: true }) : fail(502, "send");
}
