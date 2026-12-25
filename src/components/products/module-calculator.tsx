"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { addOn as addOnText, ALL_FOUR_PRICE, bonusFixes, BUNDLE_DISCOUNT, modules as modulesText } from "@/content/offers";
import { PriceCard, usePlaces } from "@/components/products/price-card";
import { useLang } from "@/components/site/lang";
import { eur as formatEur, tr } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Links to this hash scroll to the calculator and select all four results. */
const ALL_RESULTS_HASH = "#all-results";

/** Pick screen modules, see the fixed total, book. `bookHref`: the form on the same page that takes over the choice. */
export function ModuleCalculator({ initial = "pricing", bookHref }: { initial?: string; bookHref: string }) {
  const lang = useLang();
  const t = tr(lang);
  const eur = (n: number) => formatEur(lang, n);
  const modules = modulesText(t);
  const addOn = addOnText(t);
  const [picked, setPicked] = useState<string[]>([initial]);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest(`a[href="${ALL_RESULTS_HASH}"]`)) setPicked(["landing", "onboarding", "pricing", "cancel"]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const { chosen, discount, total, days } = (() => {
    const chosen = modules.filter((m) => picked.includes(m.id));
    const subtotal = chosen.reduce((s, m) => s + m.price, 0);
    const discount =
      chosen.length === modules.length ? subtotal - ALL_FOUR_PRICE : chosen.length >= 2 ? Math.round(subtotal * BUNDLE_DISCOUNT) : 0;
    const total = subtotal - discount + (demo ? addOn.price : 0);
    const days = chosen.length ? Math.max(...chosen.map((m) => m.days)) + (chosen.length - 1) * 3 : 0;
    return { chosen, discount, total, days };
  })();

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const places = usePlaces();
  const fixes = t(`${bonusFixes(chosen.length)} quick fixes`, `${bonusFixes(chosen.length)} schnelle Verbesserungen`);

  const choice = { results: [...chosen.map((m) => m.name), ...(demo ? [addOn.name] : []), ...(chosen.length ? [`Bonus: ${fixes}`] : [])], total: eur(total), days };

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

      <PriceCard
        choice={{ service: "Product Redesign", ...choice }}
        before={discount > 0 ? eur(total + discount) : undefined}
        lines={[t(`Ready in ${days} working days`, `Fertig in ${days} Werktagen`), t(`${fixes} for free`, `${fixes} gratis`), places]}
        missing={chosen.length ? undefined : t("Choose at least one result", "Mindestens ein Ergebnis wählen")}
        bookHref={bookHref}
      >
        {chosen.length < modules.length && (
          <button type="button" onClick={() => setPicked(modules.map((m) => m.id))} className="mt-6 border-t border-black/15 pt-6 text-center font-sans text-sm font-semibold underline decoration-black/30 underline-offset-4 hover:decoration-black">
            {t(`Get all 4 results for ${eur(ALL_FOUR_PRICE)}`, `Alle 4 Ergebnisse für ${eur(ALL_FOUR_PRICE)}`)}
          </button>
        )}
      </PriceCard>
    </div>
  );
}
