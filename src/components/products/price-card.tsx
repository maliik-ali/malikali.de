"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Mark } from "@/components/products/redesign/mark";
import { PillButton } from "@/components/site/buttons";
import { useLang, useT } from "@/components/site/lang";
import { PROJECTS_PER_MONTH } from "@/content/offers";
import { type Booking, setBooking, useBooking } from "@/lib/booking";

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

/** "Only 3 projects in January": Ali's real monthly limit, for all services together. */
export function usePlaces() {
  const t = useT();
  const month = useStartMonth(useLang());
  return month ? t(`Only ${PROJECTS_PER_MONTH} projects in ${month}`, `Nur ${PROJECTS_PER_MONTH} Projekte im ${month}`) : t(`Only ${PROJECTS_PER_MONTH} projects a month`, `Nur ${PROJECTS_PER_MONTH} Projekte im Monat`);
}

type Props = {
  choice: Booking;
  /** Crossed-out price */
  before?: string;
  /** Three short facts. Ali wants very little text on this card. */
  lines: string[];
  /** Shown instead of the facts while nothing can be booked. */
  missing?: string;
  /** The form on the same page that takes over the choice */
  bookHref: string;
  children?: React.ReactNode;
};

/** The lime card next to every offer: price, three facts, one button. */
export function PriceCard({ choice, before, lines, missing, bookHref, children }: Props) {
  const t = useT();
  // After "Book now" the form keeps up when the visitor comes back and changes the choice.
  const choiceKey = JSON.stringify(choice);
  const booked = useBooking(choice.service) !== null;
  useEffect(() => {
    if (booked) setBooking(missing ? null : (JSON.parse(choiceKey) as Booking));
  }, [booked, choiceKey, missing]);

  return (
    <aside className="r-card flex flex-col bg-primary p-8 text-primary-foreground md:p-10 lg:sticky lg:top-28 lg:self-start" aria-live="polite">
      <p className="t-label opacity-70">{t("Your Fixed Price", "Ihr Festpreis")}</p>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
        <span className="t-h2">{choice.total}</span>
        {before && <s className="font-sans text-base opacity-60"><span className="sr-only">{t("instead of", "statt")} </span>{before}</s>}
      </p>
      {missing ? (
        <p className="mt-7 font-sans text-base">{missing}</p>
      ) : (
        <ul className="mt-7 space-y-3.5 font-sans text-base">
          {lines.map((line) => <li key={line} className="flex items-center gap-3"><Mark solid />{line}</li>)}
        </ul>
      )}
      <PillButton href={bookHref} onClick={() => setBooking(choice)} tone="ink" size="lg" disabled={!!missing} className="mt-8">{t("Book now", "Jetzt buchen")}</PillButton>
      <p className="mt-4 text-center font-sans text-sm opacity-75">{t("Pay later by invoice.", "Zahlung später per Rechnung.")}</p>
      {children}
    </aside>
  );
}
