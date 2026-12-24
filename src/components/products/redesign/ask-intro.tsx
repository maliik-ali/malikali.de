"use client";

import { useT } from "@/components/site/lang";
import { useBooking } from "@/lib/booking";

/** Heading next to the form: help with the choice, or the last step once a result is booked. */
export function AskIntro() {
  const t = useT();
  const booking = useBooking();
  return booking ? (
    <>
      <h2 className="t-h2 text-balance">{t("Almost done.", "Fast geschafft.")} <span className="text-foreground/50">{t("Where is your product?", "Wo ist Ihr Produkt?")}</span></h2>
      <p className="t-lead mt-6 max-w-[480px] text-pretty text-foreground/70">{t("Send your product link. I reply by email with the invoice and a short intake form. You pay nothing now.", "Schicken Sie Ihren Produktlink. Ich antworte per E-Mail mit der Rechnung und einem kurzen Formular. Sie zahlen jetzt noch nichts.")}</p>
    </>
  ) : (
    <>
      <h2 className="t-h2 text-balance">{t("Where is your product", "Wo verliert Ihr Produkt")} <span className="text-foreground/50">{t("losing customers?", "Kunden?")}</span></h2>
      <p className="t-lead mt-6 max-w-[480px] text-pretty text-foreground/70">{t("Not sure which result you need? Send me your link. I look at your product and tell you which one I would fix first. Free, by email, no call.", "Nicht sicher, welches Ergebnis Sie brauchen? Schicken Sie mir Ihren Link. Ich sehe mir Ihr Produkt an und sage Ihnen, womit ich anfangen würde. Kostenlos, per E-Mail, ohne Call.")}</p>
    </>
  );
}
