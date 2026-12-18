"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { addOn, BUNDLE_DISCOUNT, modules, SPRINT_PRICE } from "@/content/offers";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const eur = (n: number) => `€${n.toLocaleString("en-US")}`;

/** Pick screen modules, see the fixed total, book by email (until online payment is set up). */
export function ModuleCalculator() {
  const [picked, setPicked] = useState<string[]>(["pricing"]);
  const [demo, setDemo] = useState(false);

  const { chosen, subtotal, discount, total, days } = useMemo(() => {
    const chosen = modules.filter((m) => picked.includes(m.id));
    const subtotal = chosen.reduce((s, m) => s + m.price, 0);
    const discount = chosen.length >= 2 ? Math.round(subtotal * BUNDLE_DISCOUNT) : 0;
    const total = subtotal - discount + (demo ? addOn.price : 0);
    const days = chosen.length ? Math.max(...chosen.map((m) => m.days)) + (chosen.length - 1) * 3 : 0;
    return { chosen, subtotal, discount, total, days };
  }, [picked, demo]);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const sprintIsBetter = total >= SPRINT_PRICE * 0.85;

  const mail = `mailto:${site.email}?subject=${encodeURIComponent("Booking: Revenue Screen Redesign")}&body=${encodeURIComponent(
    `Modules: ${chosen.map((m) => `${m.name} (${m.screen})`).join(", ") || "-"}${demo ? `, ${addOn.name}` : ""}\nTotal: ${eur(total)} (plus VAT)\n\nProduct link:\nCompany:\nWhat should improve:`
  )}`;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <fieldset className="grid gap-3">
        <legend className="sr-only">Choose your modules</legend>
        {modules.map((m) => {
          const on = picked.includes(m.id);
          return (
            <label
              key={m.id}
              className={cn(
                "flex cursor-pointer gap-5 border p-6 transition-colors md:p-7",
                on ? "border-primary bg-primary/10" : "border-white/10 bg-card hover:border-white/30"
              )}
            >
              <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(m.id)} />
              <span
                aria-hidden
                className={cn("mt-1 grid size-6 shrink-0 place-items-center border peer-focus-visible:ring-2 peer-focus-visible:ring-primary", on ? "border-primary bg-primary text-primary-foreground" : "border-white/30")}
              >
                {on && <Check className="size-4" strokeWidth={3} />}
              </span>
              <span className="flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-xl font-bold text-white">{m.name}</span>
                  <span className="font-display text-xl font-bold text-white">{eur(m.price)}</span>
                </span>
                <span className="mt-1 block font-sans text-base text-primary">{m.outcome}</span>
                <span className="mt-2 block font-sans text-sm text-white/60">{m.screen}: {m.includes} · {m.days} days</span>
              </span>
            </label>
          );
        })}
        <label className={cn("flex cursor-pointer gap-5 border border-dashed p-6 transition-colors md:p-7", demo ? "border-primary" : "border-white/20 hover:border-white/40")}>
          <input type="checkbox" className="peer sr-only" checked={demo} onChange={() => setDemo((d) => !d)} />
          <span aria-hidden className={cn("mt-1 grid size-6 shrink-0 place-items-center border peer-focus-visible:ring-2 peer-focus-visible:ring-primary", demo ? "border-primary bg-primary text-primary-foreground" : "border-white/30")}>
            {demo && <Check className="size-4" strokeWidth={3} />}
          </span>
          <span className="flex-1">
            <span className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-display text-xl font-bold text-white">Add-on: {addOn.name}</span>
              <span className="font-display text-xl font-bold text-white">+{eur(addOn.price)}</span>
            </span>
            <span className="mt-1 block font-sans text-base text-primary">{addOn.outcome}</span>
            <span className="mt-2 block font-sans text-sm text-white/60">{addOn.screen}: {addOn.includes}</span>
          </span>
        </label>
      </fieldset>

      <aside className="flex flex-col bg-primary p-8 text-primary-foreground md:p-10 lg:sticky lg:top-28 lg:self-start" aria-live="polite">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">Your fixed price</p>
        <p className="mt-4 font-display text-[clamp(56px,6vw,80px)] font-bold leading-none">{eur(total)}</p>
        <p className="mt-3 font-sans text-sm opacity-75">plus VAT · {chosen.length ? `delivered in about ${days} working days` : "choose at least one module"}</p>
        <dl className="mt-6 space-y-2 border-t border-black/15 pt-6 font-sans text-sm">
          <div className="flex justify-between"><dt>Modules ({chosen.length})</dt><dd>{eur(subtotal)}</dd></div>
          {discount > 0 && <div className="flex justify-between font-semibold"><dt>Bundle discount (2+ modules, −10%)</dt><dd>−{eur(discount)}</dd></div>}
          {demo && <div className="flex justify-between"><dt>{addOn.name}</dt><dd>{eur(addOn.price)}</dd></div>}
        </dl>
        {sprintIsBetter && (
          <p className="mt-6 bg-background p-4 font-sans text-sm text-white">
            Need most of your app? The <strong className="text-primary">full Redesign Sprint</strong> covers up to 8 key screens for {eur(SPRINT_PRICE)}.
          </p>
        )}
        <a
          href={chosen.length ? mail : undefined}
          aria-disabled={!chosen.length}
          className={cn("t-btn group mt-8 inline-flex h-14 items-center justify-center gap-1 bg-background px-6 text-white transition-colors hover:bg-black", !chosen.length && "pointer-events-none opacity-40")}
        >
          Book now
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={2} />
        </a>
        <p className="mt-4 font-sans text-xs opacity-70">You’ll get a short intake form and an invoice. Work starts when it’s paid.</p>
      </aside>
    </div>
  );
}
