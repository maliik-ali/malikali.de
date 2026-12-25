"use client";

import { Check, ChevronDown, X } from "lucide-react";
import { PriceCard, usePlaces } from "@/components/products/price-card";
import { useLang } from "@/components/site/lang";
import { DESIGN_SYSTEM } from "@/content/offers";
import { eur, tr, type T } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const Knob = ({ on }: { on?: boolean }) => <span className={cn("flex h-6 w-11 items-center rounded-full p-0.5", on ? "justify-end bg-ink" : "bg-ink/20")}><span className={cn("size-5 rounded-full", on ? "bg-primary" : "bg-white")} /></span>;

/** The core parts, drawn as they look in a finished system. */
const parts = (t: T) => [
  ["Buttons", t("Every variant and state", "Alle Varianten und Zustände"), <><span key="a" className="rounded-full bg-primary whitespace-nowrap px-4 py-2 max-sm:px-3 font-semibold">{t("Save", "Speichern")}</span><span key="b" className="rounded-full whitespace-nowrap px-4 py-2 max-sm:px-3 font-semibold inset-ring inset-ring-ink/25">{t("Cancel", "Abbrechen")}</span></>],
  [t("Forms", "Formulare"), t("Fields, switches, checkboxes", "Felder, Schalter, Checkboxen"), <><span key="a" className="flex-1 rounded-[10px] px-3 py-2 text-ink/70 inset-ring inset-ring-ink/20">{t("Email", "E-Mail")}</span><Knob key="b" on /></>],
  ["Navigation", t("Menus, tabs, breadcrumbs", "Menüs, Tabs, Breadcrumbs"), <span key="a" className="flex w-full justify-between gap-1 rounded-full bg-white p-1 inset-ring inset-ring-ink/10"><span className="rounded-full bg-ink px-3 py-1.5 font-semibold text-white">{t("Home", "Start")}</span><span className="px-2 py-1.5">{t("Reports", "Berichte")}</span><span className="px-2 py-1.5">Team</span></span>],
  [t("Tables", "Tabellen"), t("Sorting, filters, empty states", "Sortierung, Filter, leere Zustände"), <span key="a" className="grid w-full gap-1.5"><span className="flex justify-between text-xs text-ink/65"><span className="flex items-center gap-1">{t("Customer", "Kunde")} <ChevronDown className="size-3" /></span><span>{t("Plan", "Tarif")}</span></span>{[["Acme", "Pro"], ["Nord AG", "Team"]].map(([a, b]) => <span key={a} className="flex justify-between border-t border-ink/10 pt-1.5"><span>{a}</span><span className="font-semibold">{b}</span></span>)}</span>],
  [t("Dialogs", "Dialoge"), t("Windows, menus, tooltips", "Fenster, Menüs, Tooltips"), <span key="a" className="w-full rounded-[12px] bg-white p-3 shadow-[0_12px_26px_-12px_rgb(0_0_0/0.3)]"><span className="flex items-center justify-between font-semibold">{t("Delete report?", "Bericht löschen?")} <X className="size-3.5" /></span><span className="mt-2 inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">{t("Delete", "Löschen")}</span></span>],
  ["Feedback", t("Messages, badges, loading", "Meldungen, Badges, Ladezustände"), <span key="a" className="flex w-full items-center gap-2.5 rounded-full bg-ink px-3 py-2 text-white"><span className="grid size-5 place-items-center rounded-full bg-primary text-ink"><Check className="size-3" strokeWidth={3.5} /></span>{t("Changes saved", "Änderungen gespeichert")}</span>],
] as const;

export function SystemOffer({ service, bookHref }: { service: string; bookHref: string }) {
  const lang = useLang();
  const t = tr(lang);
  const places = usePlaces();
  return (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <ul className="grid gap-3 sm:grid-cols-2">
        {parts(t).map(([name, text, picture]) => (
          <li key={name} className="r-card flex flex-col bg-card p-3">
            <div aria-hidden className="r-inner flex h-[124px] items-center justify-center bg-background p-5"><div className="flex w-full max-w-[230px] items-center justify-center gap-2.5 font-sans text-sm text-ink">{picture}</div></div>
            <div className="px-3 pb-3 pt-4">
              <h3 className="t-h4">{name}</h3>
              <p className="mt-1 font-sans text-base text-foreground/70">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <PriceCard
        choice={{ service, results: [t("Design System in Figma and React", "Design-System in Figma und React")], total: eur(lang, DESIGN_SYSTEM.price), days: DESIGN_SYSTEM.days }}
        lines={[t(`Ready in ${DESIGN_SYSTEM.days} working days`, `Fertig in ${DESIGN_SYSTEM.days} Werktagen`), t("On time, or it’s free", "Pünktlich oder gratis"), places]}
        bookHref={bookHref}
      />
    </div>
  );
}
