import { getT } from "@/lib/i18n-server";
import { Marquee } from "./sheet";

/** Under the hero: the outcomes a client wants from this service, as one running line. */
export async function IntroStrip() {
  const t = await getT();
  const outcomes = [
    t("More trials become paying customers", "Mehr Testnutzer werden zahlende Kunden"),
    t("More users upgrade on their own", "Mehr Nutzer upgraden von selbst"),
    t("New features get used, not ignored", "Neue Features werden genutzt statt ignoriert"),
    t("Fewer customers cancel", "Weniger Kunden kündigen"),
  ];
  return (
    <section data-theme="dark" className="bg-background pb-8 pt-4 text-foreground md:pb-12 md:pt-6">
      <ul className="sr-only">{outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
      <Marquee className="border-y border-foreground/10 py-6" seconds={60}>
        {outcomes.map((o) => (
          <span key={o} className="flex items-center whitespace-nowrap font-display text-lg tracking-[-0.02em] text-foreground/80 md:text-2xl">
            {o}<span className="mx-7 text-[0.7em] text-accent md:mx-9">✦</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
