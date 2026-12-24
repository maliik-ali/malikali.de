"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link, useT } from "@/components/site/lang";
import { site } from "@/content/site";
import { useBooking } from "@/lib/booking";

function Choice({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset>
      <legend className="font-display text-base font-semibold">{legend}</legend>
      <div className={`mt-2.5 grid gap-1.5 rounded-[18px] bg-background p-1.5 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((o, i) => (
          <label key={o} className="relative cursor-pointer">
            <input type="radio" name={name} value={o} defaultChecked={i === 0} className="peer sr-only" />
            <span className="flex h-full min-h-12 items-center justify-center rounded-[14px] px-3 py-2 text-balance text-center font-sans text-foreground/70 transition-colors peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const fieldClass = "mt-2 w-full rounded-[14px] bg-background px-4 font-sans text-base placeholder:text-foreground/60 focus:outline-2 focus:outline-foreground";

/**
 * For visitors who can't decide: they send their link and get a recommendation.
 * After "Book now" the same form sends the booking. /api/lead mails it; if that fails, an email draft opens instead. Nothing is stored.
 */
export function LinkForm() {
  const t = useT();
  const booking = useBooking();
  const [sent, setSent] = useState<{ state: "idle" | "sending" | "done" | "draft"; href: string; booking: typeof booking }>({ state: "idle", href: "", booking });
  const state = sent.booking === booking ? sent.state : "idle"; // an old answer must not outlive a changed choice

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [
      ...(booking
        ? [`${t("Results", "Ergebnisse")}: ${booking.results.join(", ")}`, `${t("Total", "Gesamt")}: ${booking.total}`, `${t("Delivery", "Lieferung")}: ${booking.days} ${t("working days", "Werktage")}`]
        : [`${t("Problem", "Problem")}: ${get("goal")}`]),
      `${t("Product", "Produkt")}: ${get("kind")}`,
      `Link: ${get("link")}`,
      `Name: ${get("name")}`,
      `${t("Email", "E-Mail")}: ${get("email")}`,
      "",
      get("message"),
    ].join("\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent(booking ? t("Booking: Product Redesign", "Buchung: Product Redesign") : t("Which result do I need first?", "Welches Ergebnis brauche ich zuerst?"))}&body=${encodeURIComponent(body)}`;
    setSent({ state: "sending", href, booking });
    const ok = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...Object.fromEntries(data), ...(booking && { results: booking.results.join(", "), total: booking.total, days: String(booking.days) }) }),
    }).then((r) => r.ok, () => false);
    setSent({ state: ok ? "done" : "draft", href, booking });
    if (ok) form.reset();
    else window.location.href = href;
  };

  return (
    <form method="post" onSubmit={onSubmit} className="r-card relative grid gap-6 border border-foreground/10 bg-card p-6 shadow-[0_30px_60px_-30px_rgb(13_13_13/0.25)] md:p-10">
      {booking ? (
        <div>
          <p className="font-display text-base font-semibold">{t("Your choice", "Ihre Auswahl")}</p>
          <div className="mt-2.5 rounded-[18px] bg-background p-5 font-sans">
            <ul className="grid gap-2">
              {booking.results.map((r) => (
                <li key={r} className="flex items-center gap-3"><span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-ink"><Check className="size-3.5" strokeWidth={3} /></span>{r}</li>
              ))}
            </ul>
            <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-foreground/10 pt-4">
              <span><strong className="t-h4">{booking.total}</strong> <span className="text-foreground/70">· {booking.days} {t("working days", "Werktage")}</span></span>
              <a href="#calculator" className="py-1 text-sm underline underline-offset-4">{t("Change", "Ändern")}</a>
            </p>
          </div>
        </div>
      ) : (
        <Choice name="goal" legend={t("Where do you lose them?", "Wo verlieren Sie sie?")} options={[t("New users don’t pay", "Neue Nutzer zahlen nicht"), t("Existing users don’t upgrade", "Bestandskunden upgraden nicht"), t("Other issue", "Anderes Problem")]} />
      )}
      <Choice name="kind" legend={t("What do you want to improve?", "Was möchten Sie verbessern?")} options={[t("Web app / SaaS", "Web-App / SaaS"), t("Website / mobile app", "Website / Mobile App")]} />
      <div>
        <label htmlFor="lead-link" className="font-display text-base font-semibold">{t("Link to your product", "Link zu Ihrem Produkt")}</label>
        <input id="lead-link" name="link" required inputMode="url" autoComplete="url" placeholder="https://" aria-describedby="lead-link-hint" className={`${fieldClass} h-14`} />
        <p id="lead-link-hint" className="mt-2 font-sans text-sm text-foreground/70">{t("A website, app store page or demo link is enough.", "Website, App-Store-Seite oder Demo-Link reicht.")}</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        <div>
          <label htmlFor="lead-name" className="font-display text-base font-semibold">Name</label>
          <input id="lead-name" name="name" required autoComplete="name" className={`${fieldClass} h-14`} />
        </div>
        <div>
          <label htmlFor="lead-email" className="font-display text-base font-semibold">{t("Email", "E-Mail")}</label>
          <input id="lead-email" name="email" type="email" required autoComplete="email" className={`${fieldClass} h-14`} />
        </div>
      </div>
      <div>
        <label htmlFor="lead-message" className="font-display text-base font-semibold">{t("Your biggest problem right now", "Ihr größtes Problem gerade")} <span className="font-normal text-foreground/70">({t("optional", "optional")})</span></label>
        <textarea id="lead-message" name="message" rows={3} placeholder={t("e.g. Lots of sign-ups, but few users finish onboarding", "z. B. Viele Registrierungen, aber wenige beenden das Onboarding")} className={`${fieldClass} py-3.5`} />
      </div>
      {/* Trap for bots: people never see or reach this field */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>Company <input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" aria-disabled={state === "sending"} className="t-btn group flex h-14 cursor-pointer items-center justify-between rounded-full bg-ink pl-7 pr-1.5 text-white transition-colors hover:bg-primary hover:text-ink">
        {state === "sending" ? t("Sending …", "Wird gesendet …") : booking ? t("Send your booking", "Buchung senden") : t("Send your link", "Link senden")}
        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-white text-ink transition-transform group-hover:-rotate-45"><ArrowRight className="size-5" strokeWidth={2.25} /></span>
      </button>
      <p role="status" className="font-sans text-sm leading-relaxed text-foreground/70">
        {state === "done" ? (
          <strong className="font-semibold text-foreground">{t("Thank you, your message has arrived. I reply within 24 hours, Mon–Fri.", "Danke, Ihre Nachricht ist angekommen. Ich antworte innerhalb von 24 Stunden, Mo–Fr.")}</strong>
        ) : state === "draft" ? (
          <>{t("Almost done: press send in your email app. Nothing opened?", "Fast fertig: Senden Sie die Mail in Ihrer E-Mail-App ab. Nichts geöffnet?")} <a href={sent.href} className="font-semibold text-foreground underline underline-offset-4">{t("Open the draft again", "Entwurf erneut öffnen")}</a> {t("or write to", "oder schreiben Sie an")} {site.email}.</>
        ) : (
          <>{t("I use your answers only to reply to you.", "Ich nutze Ihre Angaben nur, um Ihnen zu antworten.")} <Link href="/privacy" className="underline underline-offset-4">{t("Data Protection", "Datenschutz")}</Link></>
        )}
      </p>
    </form>
  );
}
