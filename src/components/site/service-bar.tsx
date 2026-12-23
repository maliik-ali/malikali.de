"use client";

import { Link, useBarePath, useT } from "./lang";

/** Service pages that show the bar, and where its link goes on each of them. */
const targets: Record<string, string> = {
  "/product-redesign": "#calculator",
  "/saas": "/product-redesign#calculator",
  "/saas/more-paying-customers": "#checkout",
};

/** Lime offer bar above the menu. Service pages only. */
export function ServiceBar() {
  const target = targets[useBarePath()];
  const t = useT();
  if (!target) return null;
  return (
    <aside aria-label={t("Offer", "Angebot")} className="bg-primary text-primary-foreground">
      <p className="container-site py-3 text-center font-sans text-sm leading-snug md:text-base">
        <strong className="font-bold">{t("Fixed price, paid online, no sales calls:", "Festpreis, online bezahlt, keine Verkaufsgespräche:")}</strong>{" "}
        {t("pick your result and get your redesigned screens in 5–7 days.", "Ergebnis wählen und neue Screens in 5–7 Tagen erhalten.")}{" "}
        <Link href={target} className="ml-1 whitespace-nowrap font-bold underline decoration-2 underline-offset-4 hover:no-underline focus-visible:outline-ink">
          {t("Choose your result", "Ergebnis wählen")}
        </Link>
      </p>
    </aside>
  );
}
