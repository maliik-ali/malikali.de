import { Link } from "@/components/site/lang";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { getT } from "@/lib/i18n-server";
import type { T } from "@/lib/i18n";

const included = (t: T) => [
  t("UX/UI audit: where and why users drop off", "UX/UI-Audit: wo und warum Nutzer abspringen"),
  t("Up to 8 key screens redesigned, mobile + desktop", "Bis zu 8 zentrale Screens neu gestaltet, Mobile + Desktop"),
  t("Clickable prototype, tested with 5 real users", "Klickbarer Prototyp, getestet mit 5 echten Nutzern"),
  t("Developer-ready handoff + 30 days build support", "Entwicklungsfertige Übergabe + 30 Tage Support bei der Umsetzung"),
];

/** One productized offer on the home page; details and buying live on /offer. */
export async function HomeOffer() {
  const t = await getT();
  return (
    <section id="service" className="relative overflow-hidden py-24 md:py-40">
      <div aria-hidden className="glow -right-[75px] top-1/2 size-[150px]" />
      <div className="container-site">
        <Reveal>
          <SectionTag>{t("Service", "Leistung")}</SectionTag>
          <h2 className="t-h2 mt-4 max-w-[1000px] text-foreground">{t("One clear offer. Fixed scope, fixed price.", "Ein klares Angebot. Fester Umfang, fester Preis.")}</h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 md:mt-20">
          <div className="grid gap-px overflow-hidden border border-foreground/10 bg-foreground/10 lg:grid-cols-[1.4fr_1fr]">
            <div className="bg-card p-8 md:p-12">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t("For B2B SaaS with paying users", "Für B2B-SaaS mit zahlenden Nutzern")}</p>
              <h3 className="t-h3 mt-4 text-foreground">{t("Conversion Redesign Sprint", "Conversion-Redesign-Sprint")}</h3>
              <p className="t-body mt-4 max-w-[560px]">
                {t(
                  "Turn more trials into paying customers. I find where users drop off, redesign the screens that drive revenue and test them with real users, in 14 days.",
                  "Mehr Testnutzer werden zu zahlenden Kunden. Ich finde heraus, wo Nutzer abspringen, gestalte die umsatzrelevanten Screens neu und teste sie mit echten Nutzern, in 14 Tagen."
                )}
              </p>
              <ul className="mt-8 space-y-4">
                {included(t).map((item) => (
                  <li key={item} className="flex gap-3 font-sans text-base text-foreground md:text-lg">
                    <Check className="mt-1 size-5 shrink-0 text-accent" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-10 bg-primary p-8 text-primary-foreground md:p-12">
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">{t("Fixed price", "Festpreis")}</p>
                <p className="mt-4 font-display text-[clamp(56px,6vw,88px)] font-bold leading-none">{t("€4,900", "4.900 €")}</p>
                <p className="mt-4 font-sans text-base">{t("14 days · 100% money-back guarantee · 3 slots a month", "14 Tage · 100 % Geld-zurück-Garantie · 3 Plätze pro Monat")}</p>
                <p className="mt-6 border-t border-black/15 pt-6 font-sans text-base">
                  {t(
                    <>Not ready for a sprint? Start with the <strong>UX/UI Audit for €1,290</strong> (5 days). The fee is credited if you book the sprint within 30 days.</>,
                    <>Noch nicht bereit für einen Sprint? Starten Sie mit dem <strong>UX/UI-Audit für 1.290 €</strong> (5 Tage). Der Betrag wird angerechnet, wenn Sie den Sprint innerhalb von 30 Tagen buchen.</>
                  )}
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <Link
                  href="/offer"
                  className="t-btn group inline-flex h-14 items-center justify-center gap-1 bg-ink px-8 text-white transition-colors hover:bg-black"
                >
                  {t("See the offer", "Zum Angebot")}
                  <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:rotate-45" strokeWidth={2} />
                </Link>
                <Link href="/offer#contact" className="text-center font-sans text-base font-semibold underline underline-offset-4">
                  {t("Or get a free conversion leak audit", "Oder kostenlosen Conversion-Check anfordern")}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="t-body mt-8">
            {t("Need a new product or an MVP instead?", "Sie brauchen stattdessen ein neues Produkt oder ein MVP?")}{" "}
            <Link href="/contact" className="font-semibold text-foreground underline underline-offset-4">{t("Full product design and MVPs on request.", "Komplettes Produktdesign und MVPs auf Anfrage.")}</Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
