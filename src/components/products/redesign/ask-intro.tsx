"use client";

import { useT } from "@/components/site/lang";
import { useBooking } from "@/lib/booking";
import type { AskCopy } from "./link-form";

/** Heading next to the form: help with the choice, or the last step once a result is booked. */
export function AskIntro({ copy }: { copy: AskCopy }) {
  const t = useT();
  const booking = useBooking(copy.service);
  return booking ? (
    <>
      <h2 className="t-h2 text-balance">{t("Almost done.", "Fast geschafft.")} <span className="text-foreground/50">{t("Where is your product?", "Wo ist Ihr Produkt?")}</span></h2>
      <p className="t-lead mt-6 max-w-[480px] text-pretty text-foreground/70">{t("Send your product link. I reply by email with the invoice and a short intake form. You pay nothing now.", "Schicken Sie Ihren Produktlink. Ich antworte per E-Mail mit der Rechnung und einem kurzen Formular. Sie zahlen jetzt noch nichts.")}</p>
    </>
  ) : (
    <>
      <h2 className="t-h2 text-balance">{copy.title} <span className="text-foreground/50">{copy.tone}</span></h2>
      <p className="t-lead mt-6 max-w-[480px] text-pretty text-foreground/70">{copy.text}</p>
    </>
  );
}
