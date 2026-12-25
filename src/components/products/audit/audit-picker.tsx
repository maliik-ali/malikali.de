"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PriceCard } from "@/components/products/price-card";
import { useLang } from "@/components/site/lang";
import { AUDIT } from "@/content/offers";
import { eur } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const flows = [
  ["Landing page", "Do visitors understand what you offer?"],
  ["Sign-up", "What stops people from creating an account?"],
  ["Onboarding", "How fast do new users get a first result?"],
  ["Core feature", "Is the main task easy to find and finish?"],
  ["New feature", "Why do so few users try it?"],
  ["Pricing and checkout", "Can people choose a plan and pay on their own?"],
  ["Cancel flow", "Do you offer a pause or a smaller plan?"],
];
const UNSURE = "Not sure yet";

/** Pick up to five parts of the product, at one price, and book. */
export function AuditPicker({ service, bookHref }: { service: string; bookHref: string }) {
  const lang = useLang();
  const [picked, setPicked] = useState(["Sign-up", "Onboarding", "Pricing and checkout"]);
  const full = picked.length >= AUDIT.flows;
  const toggle = (name: string) =>
    setPicked((p) => {
      if (p.includes(name)) return p.filter((x) => x !== name);
      if (name === UNSURE) return [UNSURE];
      return [...p.filter((x) => x !== UNSURE), name];
    });

  return (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">Choose up to five parts of your product</legend>
        {[...flows, [UNSURE, "I pick the parts that matter most for you."]].map(([name, text]) => {
          const on = picked.includes(name);
          const off = full && !on && name !== UNSURE;
          return (
            <label
              key={name}
              className={cn(
                "r-card flex gap-4 border p-6 transition-colors",
                on ? "cursor-pointer border-accent bg-primary/10" : off ? "cursor-not-allowed border-foreground/10 bg-card" : "cursor-pointer border-foreground/10 bg-card hover:border-foreground/30",
                name === UNSURE && "border-dashed"
              )}
            >
              <input type="checkbox" className="peer sr-only" checked={on} disabled={off} onChange={() => toggle(name)} />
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
        choice={{ service, results: [service, `${picked.length > 1 ? "Parts" : "Part"} to check: ${picked.join(", ")}`], total: eur(lang, AUDIT.price), days: AUDIT.days }}
        lines={[`Ready in ${AUDIT.days} working days`, "At least 10 fixes, or it’s free", `${eur(lang, AUDIT.price)} off a later redesign`]}
        missing={picked.length ? undefined : "Choose at least one part"}
        bookHref={bookHref}
      />
    </div>
  );
}
