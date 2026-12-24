import { Code, KeyRound, PenTool, Play, Search, SquareMousePointer } from "lucide-react";
import { ModuleCalculator } from "@/components/products/module-calculator";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { Head, Sheet } from "./sheet";

/** The whole decision in one place: pick a result, see the price and book, then what is included and the guarantee. */
export async function Offer() {
  const t = await getT();
  const included = [
    { icon: PenTool, title: t("Your key screens, redesigned", "Ihre wichtigsten Screens, neu gestaltet"), text: t("In Figma, for desktop and mobile.", "In Figma, für Desktop und Mobile.") },
    { icon: Search, title: t("A reason for every change", "Ein Grund für jede Änderung"), text: t("A short note on each screen: where users drop off and what the new design does about it.", "Eine kurze Notiz pro Screen: wo Nutzer abspringen und was das neue Design dagegen tut.") },
    { icon: SquareMousePointer, title: t("Clickable prototype", "Klickbarer Prototyp"), text: t("Click through it, share it with your team, test it with users.", "Zum Durchklicken, Teilen im Team und Testen mit Nutzern.") },
    { icon: Code, title: t("Developer-ready handoff", "Übergabe für Entwickler"), text: t("Specs, states and assets your team can build from.", "Specs, Zustände und Assets, mit denen Ihr Team direkt bauen kann.") },
    { icon: Play, title: t("10-minute video walkthrough", "10-minütiger Video-Walkthrough"), text: t("Recorded, so nobody needs a meeting.", "Aufgezeichnet, damit niemand ein Meeting braucht.") },
    { icon: KeyRound, title: t("You own everything", "Alles gehört Ihnen"), text: t("All Figma files and assets are yours, with no subscription.", "Alle Figma-Dateien und Assets gehören Ihnen, ohne Abo.") },
  ];
  const guarantee = [
    [t("Delivered on time, or you get every cent back.", "Pünktlich geliefert, oder Sie bekommen jeden Cent zurück."), t("If your screens aren’t delivered within the promised working days after your intake form is complete, you get a full refund.", "Wenn Ihre Screens nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück.")],
    [t("One revision round is always included.", "Eine Korrekturrunde ist immer dabei."), t("Tell me what doesn’t feel right and I revise it before your developers start.", "Sagen Sie mir, was nicht passt, und ich überarbeite es, bevor Ihre Entwickler starten.")],
  ];
  return (
    <Sheet tone="grey" id="calculator">
      <div className="container-site">
        <Head label={t("The Offer", "Das Angebot")} title={t("Which result", "Welches Ergebnis")} tone={t("do you want first?", "möchten Sie zuerst?")}>
          {t("Take the one that hurts most, or combine them and pay less.", "Nehmen Sie das dringendste oder kombinieren Sie und zahlen Sie weniger.")}
        </Head>
        <ModuleCalculator initial="onboarding" />

        <Reveal className="mt-3.5">
          <div className="r-card border border-foreground/10 bg-card p-6 md:p-12">
            <h3 className="t-h3 text-balance">{t("Included with every result", "Bei jedem Ergebnis dabei")}</h3>
            <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-y-10">
              {included.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-ink"><Icon className="size-5" strokeWidth={1.8} /></span>
                  <div>
                    <h4 className="t-h4">{title}</h4>
                    <p className="mt-1.5 text-pretty font-sans text-base leading-relaxed text-foreground/70">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="mt-3.5">
          <div id="guarantee" data-theme="dark" className="r-card grid items-center gap-8 bg-ink p-6 text-white md:grid-cols-[auto_1fr] md:gap-14 md:p-12">
            <Seal text={t("On time or it’s free · 100% money back · ", "Pünktlich oder gratis · 100 % Geld zurück · ")} label={t("Refund", "zurück")} />
            <div>
              <h3 className="t-h3 text-balance">{t("The “on time or it’s free” guarantee", "Die Garantie: „Pünktlich oder gratis“")}</h3>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {guarantee.map(([title, text]) => (
                  <li key={title} className="border-t border-white/15 pt-4">
                    <p className="t-h4 text-balance">{title}</p>
                    <p className="mt-2 text-pretty font-sans text-base leading-relaxed text-white/70">{text}</p>
                  </li>
                ))}
              </ul>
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
      <div className="absolute inset-[20%] flex flex-col items-center justify-center rounded-full bg-[#1b1b1b]">
        <span className="t-h3 text-primary">100%</span>
        <span className="mt-1.5 font-display text-xs uppercase tracking-[0.16em] text-white">{label}</span>
      </div>
    </div>
  );
}
