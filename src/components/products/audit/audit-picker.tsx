"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PriceCard } from "@/components/products/price-card";
import { useLang } from "@/components/site/lang";
import { AUDIT } from "@/content/offers";
import { eur, tr, type T } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const UNSURE = "unsure";
const flows = (t: T) => [
  { id: "landing", name: t("Landing page", "Landingpage"), text: t("Do visitors understand what you offer?", "Verstehen Besucher, was Sie anbieten?") },
  { id: "signup", name: t("Sign-up", "Registrierung"), text: t("What stops people from creating an account?", "Was hält Menschen davon ab, ein Konto anzulegen?") },
  { id: "onboarding", name: "Onboarding", text: t("How fast do new users get a first result?", "Wie schnell kommen neue Nutzer zum ersten Ergebnis?") },
  { id: "core", name: t("Core feature", "Kernfunktion"), text: t("Is the main task easy to find and finish?", "Ist die wichtigste Aufgabe leicht zu finden und zu erledigen?") },
  { id: "feature", name: t("New feature", "Neues Feature"), text: t("Why do so few users try it?", "Warum probieren es so wenige aus?") },
  { id: "pricing", name: t("Pricing and checkout", "Preise und Checkout"), text: t("Can people choose a plan and pay on their own?", "Können Nutzer selbst einen Tarif wählen und bezahlen?") },
  { id: "cancel", name: t("Cancel flow", "Kündigung"), text: t("Do you offer a pause or a smaller plan?", "Bieten Sie eine Pause oder einen kleineren Tarif an?") },
  { id: UNSURE, name: t("Not sure yet", "Noch nicht sicher"), text: t("I pick the parts that matter most for you.", "Ich wähle die Bereiche, die für Sie am wichtigsten sind.") },
];

/** Pick up to five parts of the product, at one price, and book. */
export function AuditPicker({ service, bookHref }: { service: string; bookHref: string }) {
  const lang = useLang();
  const t = tr(lang);
  const all = flows(t);
  const [picked, setPicked] = useState(["signup", "onboarding", "pricing"]);
  const full = picked.length >= AUDIT.flows;
  const toggle = (id: string) =>
    setPicked((p) => {
      if (p.includes(id)) return p.filter((x) => x !== id);
      if (id === UNSURE) return [UNSURE];
      return [...p.filter((x) => x !== UNSURE), id];
    });

  return (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">{t("Choose up to five parts of your product", "Bis zu fünf Bereiche Ihres Produkts auswählen")}</legend>
        {all.map(({ id, name, text }) => {
          const on = picked.includes(id);
          const off = full && !on && id !== UNSURE;
          return (
            <label
              key={id}
              className={cn(
                "r-card flex gap-4 border p-6 transition-colors",
                on ? "cursor-pointer border-accent bg-primary/10" : off ? "cursor-not-allowed border-foreground/10 bg-card" : "cursor-pointer border-foreground/10 bg-card hover:border-foreground/30",
                id === UNSURE && "border-dashed"
              )}
            >
              <input type="checkbox" className="peer sr-only" checked={on} disabled={off} onChange={() => toggle(id)} />
              <span aria-hidden className={cn("mt-1 grid size-6 shrink-0 place-items-center rounded-[7px] border peer-focus-visible:ring-2 peer-focus-visible:ring-accent", on ? "border-accent bg-primary text-primary-foreground" : off ? "border-foreground/15" : "border-foreground/30")}>
                {on && <Check className="size-4" strokeWidth={3} />}
              </span>
              <span>
                <span className={cn("t-h4 block", off ? "text-foreground/60" : "text-foreground")}>{name}</span>
                <span className="mt-1 block text-pretty font-sans text-base text-foreground/70">{text}</span>
              </span>
            </label>
          );
        })}
      </fieldset>
      <PriceCard
        choice={{ service, results: [t("UX Audit", "UX-Audit"), `${t("To check", "Zu prüfen")}: ${all.filter((f) => picked.includes(f.id)).map((f) => f.name).join(", ")}`], total: eur(lang, AUDIT.price), days: AUDIT.days }}
        lines={[t(`Ready in ${AUDIT.days} working days`, `Fertig in ${AUDIT.days} Werktagen`), t("At least 10 fixes, or it’s free", "Mindestens 10 Lösungen, oder gratis"), t(`${eur(lang, AUDIT.price)} off a later redesign`, `${eur(lang, AUDIT.price)} Rabatt aufs Redesign`)]}
        missing={picked.length ? undefined : t("Choose at least one part", "Mindestens einen Bereich wählen")}
        bookHref={bookHref}
      />
    </div>
  );
}
