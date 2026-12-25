import { ModuleCalculator } from "@/components/products/module-calculator";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { Included, type IncludedItem } from "./included";
import { Head, Sheet } from "./sheet";

/** The whole decision in one place: pick a result, see the price and book, then what is included. */
export async function Offer() {
  const t = await getT();
  const items: IncludedItem[] = [
    { picture: "screens", title: t("Your key screens, redesigned", "Ihre wichtigsten Screens, neu gestaltet"), text: t("In Figma, for desktop and mobile.", "In Figma, für Desktop und Mobile.") },
    { picture: "note", title: t("A reason for every change", "Ein Grund für jede Änderung"), text: t("A short note on each screen: where users drop off and what the new design does about it.", "Eine kurze Notiz pro Screen: wo Nutzer abspringen und was das neue Design dagegen tut.") },
    { picture: "prototype", title: t("Clickable prototype", "Klickbarer Prototyp"), text: t("Click through it, share it with your team, test it with users.", "Zum Durchklicken, Teilen im Team und Testen mit Nutzern.") },
    { picture: "specs", title: t("Developer-ready handoff", "Übergabe für Entwickler"), text: t("Specs, states and assets your team can build from.", "Specs, Zustände und Assets, mit denen Ihr Team direkt bauen kann.") },
    { picture: "video", title: t("10-minute video walkthrough", "Video-Erklärung, 10 Minuten"), text: t("Recorded, so nobody needs a meeting.", "Aufgezeichnet, damit niemand ein Meeting braucht.") },
    { picture: "files", title: t("You own everything", "Alles gehört Ihnen"), text: t("All Figma files and assets are yours, with no subscription.", "Alle Figma-Dateien und Assets gehören Ihnen, ohne Abo."), files: [t("Key screens", "Wichtige Screens"), t("Prototype", "Prototyp"), t("Specs and assets", "Specs und Assets")] },
  ];
  return (
    <Sheet tone="grey" id="calculator">
      <div className="container-site">
        <Head label={t("The Offer", "Das Angebot")} title={t("Which result", "Welches Ergebnis")} tone={t("do you want first?", "möchten Sie zuerst?")}>
          {t("Pick the one you need most, or combine them and pay less.", "Nehmen Sie das dringendste oder kombinieren Sie und zahlen Sie weniger.")}
        </Head>
        <ModuleCalculator initial="onboarding" bookHref="#ask" />

        <Reveal className="mt-3.5 lg:mt-5">
          <Included title={t("Included", "Alles dabei")} tone={t("with every result", "bei jedem Ergebnis")} note={t("Six things, one fixed price.", "Sechs Dinge, ein Festpreis.")} items={items} />
        </Reveal>
      </div>
    </Sheet>
  );
}
