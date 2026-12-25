"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import { PillButton } from "@/components/site/buttons";
import { addOn as addOnText, ALL_FOUR_PRICE, bonusFixes, BUNDLE_DISCOUNT, modules as modulesText, PROJECTS_PER_MONTH, quickWins } from "@/content/offers";
import { Mark } from "@/components/products/redesign/mark";
import { useLang } from "@/components/site/lang";
import { eur as formatEur, tr } from "@/lib/i18n";
import { site } from "@/content/site";
import { type Booking, setBooking, useBooking } from "@/lib/booking";
import { cn } from "@/lib/utils";


/** Links to this hash scroll to the calculator and select all four results. */
const ALL_RESULTS_HASH = "#all-results";

const noStore = () => () => {};
/** The month new bookings go into, as "2026-12". From the 21st on that is next month. Null on the server. */
const bookingMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + (now.getDate() > 20 ? 1 : 0)}`;
};
function useStartMonth(lang: string) {
  const key = useSyncExternalStore(noStore, bookingMonth, () => null);
  if (!key) return null;
  const [year, month] = key.split("-").map(Number);
  return new Date(year, month, 1).toLocaleDateString(lang === "de" ? "de-DE" : "en-US", { month: "long" });
}

/** Pick screen modules, see the fixed total, book by email (until online payment is set up). */
/** `bookHref`: a form on the same page that takes over the choice. Without it "Book now" opens an email. */
export function ModuleCalculator({ initial = "pricing", bookHref }: { initial?: string; bookHref?: string }) {
  const lang = useLang();
  const t = tr(lang);
  const eur = (n: number) => formatEur(lang, n);
  const modules = modulesText(t);
  const addOn = addOnText(t);
  const QUICK_WINS = quickWins(t);
  const [picked, setPicked] = useState<string[]>([initial]);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest(`a[href="${ALL_RESULTS_HASH}"]`)) setPicked(["landing", "onboarding", "pricing", "cancel"]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const { chosen, subtotal, discount, total, days } = (() => {
    const chosen = modules.filter((m) => picked.includes(m.id));
    const subtotal = chosen.reduce((s, m) => s + m.price, 0);
    const discount =
      chosen.length === modules.length ? subtotal - ALL_FOUR_PRICE : chosen.length >= 2 ? Math.round(subtotal * BUNDLE_DISCOUNT) : 0;
    const total = subtotal - discount + (demo ? addOn.price : 0);
    const days = chosen.length ? Math.max(...chosen.map((m) => m.days)) + (chosen.length - 1) * 3 : 0;
    return { chosen, subtotal, discount, total, days };
  })();

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const month = useStartMonth(lang);
  const fixes = t(`${bonusFixes(chosen.length)} quick fixes`, `${bonusFixes(chosen.length)} schnelle Verbesserungen`);

  const booking = useBooking();
  const choice = { results: [...chosen.map((m) => m.name), ...(demo ? [addOn.name] : []), ...(chosen.length ? [`Bonus: ${fixes}`] : [])], total: eur(total), days };
  // After "Book now" the form keeps up when the visitor comes back and changes the choice.
  const choiceKey = JSON.stringify(choice);
  const booked = booking !== null;
  useEffect(() => {
    if (!booked) return;
    const next = JSON.parse(choiceKey) as Booking;
    setBooking(next.days ? next : null);
  }, [booked, choiceKey]);

  const mail = `mailto:${site.email}?subject=${encodeURIComponent(t("Booking: Product Redesign", "Buchung: Product Redesign"))}&body=${encodeURIComponent(
    `${t("Results", "Ergebnisse")}: ${chosen.map((m) => `${m.name} (${m.screen})`).join(", ") || "-"}${demo ? `, ${addOn.name}` : ""}${chosen.length >= 2 ? `, ${t("bonus", "Bonus")} ${QUICK_WINS.name}` : ""}\n${t("Total", "Gesamt")}: ${eur(total)}\n\n${t("Product link:\nCompany:\nWhat should improve:", "Link zum Produkt:\nFirma:\nWas soll besser werden:")}`
  )}`;

  return (
    <div id={ALL_RESULTS_HASH.slice(1)} className="grid scroll-mt-8 gap-5 lg:grid-cols-[1.5fr_1fr]">
      <fieldset className="grid gap-3">
        <legend className="sr-only">{t("Choose your results", "Ergebnisse auswählen")}</legend>
        {modules.map((m) => {
          const on = picked.includes(m.id);
          return (
            <label
              key={m.id}
              className={cn(
                "r-card flex cursor-pointer gap-5 border p-6 transition-colors md:p-7",
                on ? "border-accent bg-primary/10" : "border-foreground/10 bg-card hover:border-foreground/30"
              )}
            >
              <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(m.id)} />
              <span
                aria-hidden
                className={cn("mt-1 grid size-6 shrink-0 place-items-center rounded-[7px] border peer-focus-visible:ring-2 peer-focus-visible:ring-accent", on ? "border-accent bg-primary text-primary-foreground" : "border-foreground/30")}
              >
                {on && <Check className="size-4" strokeWidth={3} />}
              </span>
              <span className="flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="t-h4 text-foreground">{m.name}</span>
                  <span className="t-h4 text-foreground">{eur(m.price)}</span>
                </span>
                <span className="mt-1 block font-sans text-base text-accent">{m.outcome}</span>
                <span className="mt-2 block font-sans text-sm text-foreground/60">{m.screen}: {m.includes} · {m.days} {t("days", "Tage")}</span>
              </span>
            </label>
          );
        })}
        <label className={cn("r-card flex cursor-pointer gap-5 border border-dashed p-6 transition-colors md:p-7", demo ? "border-accent" : "border-foreground/20 hover:border-foreground/40")}>
          <input type="checkbox" className="peer sr-only" checked={demo} onChange={() => setDemo((d) => !d)} />
          <span aria-hidden className={cn("mt-1 grid size-6 shrink-0 place-items-center rounded-[7px] border peer-focus-visible:ring-2 peer-focus-visible:ring-accent", demo ? "border-accent bg-primary text-primary-foreground" : "border-foreground/30")}>
            {demo && <Check className="size-4" strokeWidth={3} />}
          </span>
          <span className="flex-1">
            <span className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="t-h4 text-foreground">{t("Add-on", "Extra")}: {addOn.name}</span>
              <span className="t-h4 text-foreground">+{eur(addOn.price)}</span>
            </span>
            <span className="mt-1 block font-sans text-base text-accent">{addOn.outcome}</span>
            <span className="mt-2 block font-sans text-sm text-foreground/60">{addOn.screen}: {addOn.includes}</span>
          </span>
        </label>
      </fieldset>

      {bookHref ? (
        <aside className="r-card flex flex-col bg-primary p-8 text-primary-foreground md:p-10 lg:sticky lg:top-28 lg:self-start" aria-live="polite">
          <p className="t-label opacity-70">{t("Your Fixed Price", "Ihr Festpreis")}</p>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
            <span className="t-h2">{eur(total)}</span>
            {discount > 0 && <s className="font-sans text-base opacity-60"><span className="sr-only">{t("instead of", "statt")} </span>{eur(total + discount)}</s>}
          </p>
          {chosen.length ? (
            <ul className="mt-7 space-y-3.5 font-sans text-base">
              {[
                t(`Ready in ${days} working days`, `Fertig in ${days} Werktagen`),
                t(`${fixes} for free`, `${fixes} gratis`),
                month ? t(`Only ${PROJECTS_PER_MONTH} projects in ${month}`, `Nur ${PROJECTS_PER_MONTH} Projekte im ${month}`) : t(`Only ${PROJECTS_PER_MONTH} projects a month`, `Nur ${PROJECTS_PER_MONTH} Projekte im Monat`),
              ].map((line) => <li key={line} className="flex items-center gap-3"><Mark solid />{line}</li>)}
            </ul>
          ) : (
            <p className="mt-7 font-sans text-base">{t("Choose at least one result", "Mindestens ein Ergebnis wählen")}</p>
          )}
          <PillButton href={bookHref} onClick={() => setBooking(choice)} tone="ink" size="lg" disabled={!chosen.length} className="mt-8">{t("Book now", "Jetzt buchen")}</PillButton>
          <p className="mt-4 text-center font-sans text-sm opacity-75">{t("You pay nothing now.", "Sie zahlen jetzt noch nichts.")}</p>
          {chosen.length < modules.length && (
            <button type="button" onClick={() => setPicked(modules.map((m) => m.id))} className="mt-6 border-t border-black/15 pt-6 text-center font-sans text-sm font-semibold underline decoration-black/30 underline-offset-4 hover:decoration-black">
              {t(`Get all 4 results for ${eur(ALL_FOUR_PRICE)}`, `Alle 4 Ergebnisse für ${eur(ALL_FOUR_PRICE)}`)}
            </button>
          )}
        </aside>
      ) : (
        <aside className="r-card flex flex-col bg-primary p-8 text-primary-foreground md:p-10 lg:sticky lg:top-28 lg:self-start" aria-live="polite">
          <p className="t-label opacity-70">{t("Your Fixed Price", "Ihr Festpreis")}</p>
          <p className="t-h2 mt-4">{eur(total)}</p>
          <p className="mt-3 font-sans text-sm opacity-75">{chosen.length ? t(`Delivered in ${days} working days`, `Lieferung in ${days} Werktagen`) : t("Choose at least one result", "Mindestens ein Ergebnis wählen")}</p>
          <dl className="mt-6 space-y-2 border-t border-black/15 pt-6 font-sans text-sm">
            <div className="flex justify-between"><dt>{t("Results", "Ergebnisse")} ({chosen.length})</dt><dd>{eur(subtotal)}</dd></div>
            {discount > 0 && (
              <div className="flex justify-between font-semibold">
                <dt>{chosen.length === modules.length ? t("All 4 results bundle", "Paket: alle 4 Ergebnisse") : t("Bundle discount (−10%)", "Paketrabatt (−10 %)")}</dt>
                <dd>−{eur(discount)}</dd>
              </div>
            )}
            {chosen.length >= 2 && <div className="flex justify-between"><dt>Bonus: {QUICK_WINS.name}</dt><dd>{t("free (worth", "gratis (Wert")} {eur(QUICK_WINS.value)})</dd></div>}
            {demo && <div className="flex justify-between"><dt>{addOn.name}</dt><dd>{eur(addOn.price)}</dd></div>}
          </dl>
          {chosen.length > 0 && chosen.length < modules.length && (
            <button type="button" onClick={() => setPicked(modules.map((m) => m.id))} className="r-inner mt-6 bg-ink p-4 text-left font-sans text-sm text-white">
              {t("Want all 4 results?", "Alle 4 Ergebnisse?")}{" "}
              <strong className="text-primary">{t(`Get the bundle for ${eur(ALL_FOUR_PRICE)}`, `Das Paket für ${eur(ALL_FOUR_PRICE)}`)}</strong>{" "}
              {t("and save", "und sparen Sie")} {eur(modules.reduce((a, m) => a + m.price, 0) - ALL_FOUR_PRICE)}.
            </button>
          )}
          {chosen.length === 1 && <p className="mt-3 font-sans text-xs opacity-75">{t(`Add one more result and get 10 quick fixes free (worth ${eur(QUICK_WINS.value)}).`, `Wählen Sie ein weiteres Ergebnis und erhalten Sie 10 schnelle Verbesserungen gratis (Wert ${eur(QUICK_WINS.value)}).`)}</p>}
          <PillButton href={mail} tone="ink" size="lg" disabled={!chosen.length} className="mt-8">{t("Book now", "Jetzt buchen")}</PillButton>
          <p className="mt-4 font-sans text-xs opacity-70">{t("This opens an email with your choice. You get a short form and an invoice. The clock starts when the form is complete and the invoice is paid.", "Es öffnet sich eine E-Mail mit Ihrer Auswahl. Sie erhalten ein kurzes Formular und eine Rechnung. Die Zeit läuft, sobald das Formular vollständig und die Rechnung bezahlt ist.")}</p>
        </aside>
      )}
    </div>
  );
}
