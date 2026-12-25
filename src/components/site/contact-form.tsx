"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { sendLead } from "@/lib/send-lead";
import { BotTrap, Choice, fieldClass, labelClass } from "./form-fields";
import { Link, useT } from "./lang";

/** A thin edge, because fields and card are both nearly black in the dark theme. */
const field = `${fieldClass} inset-ring inset-ring-foreground/15`;

/** The form on /contact. /api/lead mails it; if that fails, an email draft opens instead. Nothing is stored. */
export function ContactForm() {
  const t = useT();
  const [sent, setSent] = useState<{ state: "idle" | "sending" | "done" | "draft"; href: string }>({ state: "idle", href: "" });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sent.state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [`${t("Topic", "Thema")}: ${get("topic")}`, `Name: ${get("name")}`, `${t("Email", "E-Mail")}: ${get("email")}`, "", get("message")].join("\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent(`${t("Project request", "Projektanfrage")}: ${get("topic")}`)}&body=${encodeURIComponent(body)}`;
    setSent({ state: "sending", href });
    const ok = await sendLead({ ...Object.fromEntries(data), lang: t("en", "de") });
    setSent({ state: ok ? "done" : "draft", href });
    if (ok) form.reset();
    else window.location.href = href;
  };

  return (
    <form method="post" onSubmit={onSubmit} className="r-card relative grid gap-6 border border-foreground/10 bg-card p-6 text-foreground md:p-10">
      <Choice name="topic" legend={t("What do you need?", "Was brauchen Sie?")} options={["Product Redesign", "UX Audit", "Design System", t("Something else", "Etwas anderes")]} />
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Name</label>
          <input id="contact-name" name="name" required autoComplete="name" className={`${field} h-14`} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>{t("Email", "E-Mail")}</label>
          <input id="contact-email" name="email" type="email" required autoComplete="email" className={`${field} h-14`} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className={labelClass}>{t("Your project", "Ihr Projekt")}</label>
        <textarea id="contact-message" name="message" required rows={5} placeholder={t("What are you building, and what should get better? A link helps.", "Woran arbeiten Sie, und was soll besser werden? Ein Link hilft.")} className={`${field} py-3.5`} />
      </div>
      <BotTrap />
      <button type="submit" aria-disabled={sent.state === "sending"} className="t-btn group flex h-14 cursor-pointer items-center justify-between rounded-full bg-foreground pl-7 pr-1.5 text-background transition-colors hover:bg-primary hover:text-ink">
        {sent.state === "sending" ? t("Sending …", "Wird gesendet …") : t("Send message", "Nachricht senden")}
        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-background text-foreground transition-transform group-hover:-rotate-45"><ArrowRight className="size-5" strokeWidth={2.25} /></span>
      </button>
      <p role="status" className="font-sans text-sm leading-relaxed text-foreground/70">
        {sent.state === "done" ? (
          <strong className="font-semibold text-foreground">{t("Thank you, your message has arrived. I reply within 24 hours, Mon–Fri.", "Danke, Ihre Nachricht ist angekommen. Ich antworte innerhalb von 24 Stunden, Mo–Fr.")}</strong>
        ) : sent.state === "draft" ? (
          <>{t("Almost done: press send in your email app. Nothing opened?", "Fast fertig: Senden Sie die Mail in Ihrer E-Mail-App ab. Nichts geöffnet?")} <a href={sent.href} className="font-semibold text-foreground underline underline-offset-4">{t("Open the draft again", "Entwurf erneut öffnen")}</a> {t("or write to", "oder schreiben Sie an")} {site.email}.</>
        ) : (
          <>{t("I use your answers only to reply to you.", "Ich nutze Ihre Angaben nur, um Ihnen zu antworten.")} <Link href="/privacy" className="underline underline-offset-4">{t("Data Protection", "Datenschutz")}</Link></>
        )}
      </p>
    </form>
  );
}
