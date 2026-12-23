import { Code, PenTool, Play, Search, SquareMousePointer } from "lucide-react";
import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { ALL_FOUR_PRICE, modules, MODULES_TOTAL, quickWins } from "@/content/offers";
import { eur as formatEur, tr } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Head, Sheet } from "./sheet";

/** What is included, the value stack with every price, and the guarantee. */
export async function Offer() {
  const lang = await getLang();
  const t = tr(lang);
  const eur = (n: number) => formatEur(lang, n);
  const bonus = quickWins(t);
  const tiles = [
    { icon: Search, title: t("A reason for every change", "Ein Grund für jede Änderung"), text: t("A short note on each screen: where users drop off and what the new design does about it.", "Eine kurze Notiz pro Screen: wo Nutzer abspringen und was das neue Design dagegen tut."), look: "dark" },
    { icon: PenTool, title: t("Your key screens, redesigned", "Ihre wichtigsten Screens, neu gestaltet"), text: t("The screens that matter most for revenue: landing page, onboarding, pricing and checkout, cancel flow. In Figma, for desktop and mobile.", "Die Screens mit dem größten Einfluss auf Ihren Umsatz: Landingpage, Onboarding, Preise und Checkout, Kündigung. In Figma, für Desktop und Mobile."), look: "lime" },
    { icon: SquareMousePointer, title: t("Clickable prototype", "Klickbarer Prototyp"), text: t("Click through it, share it with your team, test it with users.", "Zum Durchklicken, Teilen im Team und Testen mit Nutzern.") },
    { icon: Play, title: t("10-minute video walkthrough", "10-minütiger Video-Walkthrough"), text: t("Recorded, so nobody needs a meeting.", "Aufgezeichnet, damit niemand ein Meeting braucht.") },
    { icon: Code, title: t("Developer-ready handoff", "Übergabe für Entwickler"), text: t("Specs, states and assets your team can build from.", "Specs, Zustände und Assets, mit denen Ihr Team direkt bauen kann.") },
  ];
  const guarantee = [
    [t("Delivered on time, or you get every cent back.", "Pünktlich geliefert, oder Sie bekommen jeden Cent zurück."), t("If your screens aren’t delivered within the promised working days after your intake form is complete, you get a full refund.", "Wenn Ihre Screens nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück.")],
    [t("One revision round is always included.", "Eine Korrekturrunde ist immer dabei."), t("Tell me what doesn’t feel right and I revise it before your developers start.", "Sagen Sie mir, was nicht passt, und ich überarbeite es, bevor Ihre Entwickler starten.")],
  ];
  return (
    <Sheet tone="paper" id="included" className="scroll-mt-0">
      <div className="container-site">
        <Head n="04" label={t("What you get", "Das bekommen Sie")} title={t("Everything you need to convert more users.", "Alles, was Sie für mehr zahlende Nutzer brauchen.")} tone={t("One fixed price.", "Ein Festpreis.")}>
          {t("Every part removes one thing that usually stops a redesign from paying off: guesswork, delays, developer friction and risk.", "Jeder Teil beseitigt etwas, woran Redesigns oft scheitern: Rätselraten, Verzögerungen, Reibung mit Entwicklern und Risiko.")}
        </Head>

        <ul className="grid gap-3.5 md:grid-cols-6 lg:grid-cols-12">
          {tiles.map(({ icon: Icon, title, text, look }, i) => (
            <li key={title} className={cn(i === 0 ? "md:col-span-6 lg:col-span-5" : i === 1 ? "md:col-span-6 lg:col-span-7" : "md:col-span-2 lg:col-span-4")}>
              <Reveal delay={0.06 * (i % 3)} className="h-full">
                <div className={cn("r-card relative flex h-full flex-col p-7", look ? "min-h-[280px] lg:min-h-[330px]" : "min-h-[240px] border border-foreground/10 bg-card", look === "dark" && "bg-ink text-white", look === "lime" && "bg-primary text-ink")}>
                  <span aria-hidden className="absolute right-7 top-7 font-display text-xs font-medium tracking-[0.16em] opacity-50">0{i + 1}</span>
                  <span aria-hidden className={cn("mb-auto grid size-12 place-items-center rounded-full", look === "lime" ? "bg-ink text-primary" : look === "dark" ? "inset-ring inset-ring-white/20" : "inset-ring inset-ring-foreground/15")}><Icon className="size-5" strokeWidth={1.8} /></span>
                  <h3 className={cn("mt-9 text-balance font-display font-medium", look ? "max-w-[16ch] text-[clamp(26px,2.7vw,38px)] leading-[1.06] tracking-[-0.035em]" : "text-xl leading-tight tracking-[-0.02em]")}>{title}</h3>
                  <p className={cn("mt-3 max-w-[46ch] text-pretty font-sans text-base leading-relaxed", look === "dark" ? "text-white/70" : look === "lime" ? "text-ink/80" : "text-foreground/70")}>{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-3.5 grid gap-3.5 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="h-full">
            <div className="r-card h-full bg-ink p-6 text-white md:p-10">
              <h3 className="border-b border-dashed border-white/25 pb-5 font-display text-2xl font-medium tracking-[-0.02em]">{t("All 4 results, with their prices", "Alle 4 Ergebnisse mit Preisen")}</h3>
              <ul>
                {modules(t).map((m) => (
                  <li key={m.id} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4">
                    <span><span className="block font-display text-lg font-medium">{m.name}</span><span className="mt-0.5 block font-sans text-white/70">{m.screen}: {m.outcome}</span></span>
                    <span className="shrink-0 font-display text-lg tabular-nums">{eur(m.price)}</span>
                  </li>
                ))}
                <li className="flex items-baseline justify-between gap-6 pt-4">
                  <span><span className="block font-display text-lg font-medium text-primary">{t("Bonus", "Bonus")}: {bonus.name}</span><span className="mt-0.5 block font-sans text-white/70">{bonus.text}</span></span>
                  <span className="shrink-0 text-right font-display text-lg text-primary">{t("Free", "Gratis")}<span className="block font-sans text-sm text-white/70">{t("worth", "Wert")} {eur(bonus.value)}</span></span>
                </li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="r-card flex h-full flex-col bg-primary p-6 text-ink md:p-10">
              <p className="font-sans text-lg">{t("Bought one by one", "Einzeln gekauft")}: <s>{eur(MODULES_TOTAL)}</s></p>
              <p className="mt-5 font-display text-[clamp(68px,8vw,112px)] font-light leading-[0.9] tracking-[-0.06em]">{eur(ALL_FOUR_PRICE)}</p>
              <p className="mt-5 text-pretty font-sans text-lg leading-relaxed">{t("All 4 results with the bonus, at a fixed price in writing. You save", "Alle 4 Ergebnisse mit Bonus, als schriftlicher Festpreis. Sie sparen")} {eur(MODULES_TOTAL - ALL_FOUR_PRICE)}.</p>
              <div className="mt-auto pt-9">
                <PillButton href="#all-results" size="lg" tone="ink" className="w-full">{t("Get all 4 results", "Alle 4 Ergebnisse")}</PillButton>
                <a href="#calculator" className="mt-4 block py-1 text-center font-sans font-semibold underline underline-offset-4 hover:no-underline focus-visible:outline-ink">{t("I only need one, from €690", "Ich brauche nur eines, ab 690 €")}</a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-3.5">
          <div id="guarantee" className="r-card grid items-center gap-8 border border-foreground/10 bg-card p-6 md:grid-cols-[auto_1fr] md:gap-14 md:p-12">
            <Seal text={t("On time or it’s free · 100% money back · ", "Pünktlich oder gratis · 100 % Geld zurück · ")} label={t("Refund", "zurück")} />
            <div>
              <h3 className="text-balance font-display text-[clamp(26px,2.7vw,38px)] font-medium leading-tight tracking-[-0.03em]">{t("The “On Time or It’s Free” Guarantee", "Die Garantie: „Pünktlich oder gratis“")}</h3>
              <ol className="mt-6 grid gap-6 sm:grid-cols-2">
                {guarantee.map(([title, text], i) => (
                  <li key={title} className="border-t border-foreground/15 pt-4">
                    <span aria-hidden className="font-display text-xs font-medium tracking-[0.16em]">0{i + 1}</span>
                    <p className="mt-2 text-balance font-display text-lg font-semibold leading-snug">{title}</p>
                    <p className="mt-2 text-pretty font-sans text-base leading-relaxed text-foreground/70">{text}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-7 font-display text-lg font-medium">{t("The risk of a delay is mine, not yours.", "Das Risiko einer Verspätung trage ich, nicht Sie.")}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}

function Seal({ text, label }: { text: string; label: string }) {
  return (
    <div aria-hidden className="relative mx-auto size-[170px] md:size-[200px]">
      <svg viewBox="0 0 150 150" className="absolute inset-0 size-full animate-[spin_40s_linear_infinite]">
        <path id="seal-path" d="M75,75 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" fill="none" />
        <text className="fill-foreground font-display text-[11.5px] font-semibold uppercase">
          <textPath href="#seal-path" textLength="386" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[20%] flex flex-col items-center justify-center rounded-full bg-ink">
        <span className="font-display text-3xl font-medium leading-none tracking-[-0.03em] text-primary">100%</span>
        <span className="mt-1.5 font-display text-[11px] uppercase tracking-[0.16em] text-white">{label}</span>
      </div>
    </div>
  );
}
