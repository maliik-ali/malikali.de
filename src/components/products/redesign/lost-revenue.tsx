"use client";

import { useState } from "react";
import { PillButton } from "@/components/site/buttons";
import { useLang } from "@/components/site/lang";
import { eur, tr } from "@/lib/i18n";

/** Conversion lift of the EdTech case study (/mtb). */
const LIFT = 0.15;

/** Visitors enter their own numbers and see what a +15% conversion lift would be worth. */
export function LostRevenue() {
  const lang = useLang();
  const t = tr(lang);
  const [values, setValues] = useState({ trials: "400", rate: "8", arpa: "99", months: "18" });
  const num = (v: string, max = Infinity) => Math.min(Math.max(Number(v) || 0, 0), max);
  const money = (n: number) => eur(lang, Math.round(n));

  const customers = num(values.trials) * (num(values.rate, 100) / 100) * LIFT;
  const lost = customers * num(values.arpa) * num(values.months);

  const fields = [
    { id: "trials", label: t("New trials or sign-ups per month", "Neue Tests oder Registrierungen pro Monat") },
    { id: "rate", label: t("Trial-to-paid conversion rate", "Conversion-Rate von Test zu bezahlt"), unit: "%" },
    { id: "arpa", label: t("Average revenue per customer, per month", "Umsatz pro Kunde und Monat"), unit: "€" },
    { id: "months", label: t("Average customer lifetime", "Durchschnittliche Kundendauer"), unit: t("months", "Monate") },
  ] as const;
  const results = [
    [t("Extra paying customers / month", "Mehr zahlende Kunden / Monat"), customers >= 10 ? Math.round(customers).toString() : customers.toLocaleString(lang, { maximumFractionDigits: 1 })],
    [t("Extra lifetime revenue / year", "Mehr Kundenumsatz / Jahr"), money(lost * 12)],
  ];

  return (
    <div className="mx-auto grid max-w-[1060px] gap-3.5 lg:grid-cols-2">
      <div className="r-card grid content-start gap-5 border border-foreground/10 bg-card p-6 md:p-8">
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={`lost-${f.id}`} className="font-display text-base font-semibold">{f.label}</label>
            <div className="relative mt-2">
              <input
                id={`lost-${f.id}`}
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={values[f.id]}
                onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
                className="h-12 w-full rounded-[14px] bg-background px-4 font-sans text-base [appearance:textfield] focus:outline-2 focus:outline-foreground [&::-webkit-inner-spin-button]:appearance-none"
              />
              {"unit" in f && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-sans font-semibold text-foreground/70">{f.unit}</span>}
            </div>
          </div>
        ))}
        <p className="font-sans text-sm text-foreground/70">{t("Not sure? Use your best estimate.", "Nicht sicher? Eine Schätzung reicht.")}</p>
      </div>
      <div data-theme="dark" className="r-card relative flex flex-col overflow-hidden bg-ink p-6 text-white md:p-10">
        <span aria-hidden className="absolute -inset-x-1/4 -bottom-3/5 h-full bg-[radial-gradient(closest-side,rgb(201_243_29/0.18),transparent)]" />
        <p className="relative font-sans text-white/70">{t("Revenue you’re leaving on the table every month*", "Umsatz, den Sie jeden Monat liegen lassen*")}</p>
        <output className="t-h1 relative mt-5 block break-words text-primary tabular-nums">{money(lost)}</output>
        <dl className="relative mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-white/10">
          {results.map(([label, value]) => (
            <div key={label} className="flex flex-col justify-between gap-1.5 bg-[#161616] p-4 md:p-5">
              <dt className="font-sans text-sm text-white/65">{label}</dt>
              <dd className="t-h4 tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="relative my-5 font-sans text-sm leading-relaxed text-white/65">
          {t("*Lifetime value of the extra customers you’d win each month at +15% conversion. An estimate, not a promise.", "*Kundenwert der zusätzlichen Kunden pro Monat bei +15 % Conversion. Eine Schätzung, kein Versprechen.")}
        </p>
        <PillButton href="#calculator" size="lg" className="relative mt-auto self-start">{t("Choose Your Result", "Ergebnis wählen")}</PillButton>
      </div>
    </div>
  );
}
