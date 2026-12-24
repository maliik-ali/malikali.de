import { Code, KeyRound, PenTool, Play, Search, SquareMousePointer } from "lucide-react";
import { ModuleCalculator } from "@/components/products/module-calculator";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { Head, Sheet } from "./sheet";

/** The whole decision in one place: pick a result, see the price and book, then what is included. */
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
      </div>
    </Sheet>
  );
}
