import { getT } from "@/lib/i18n-server";
import { Marquee } from "./sheet";

/** Outcomes of /redesign. */
export async function IntroStrip() {
  const t = await getT();
  const outcomes = [
    t("More trials become paying customers", "Mehr Testnutzer werden zahlende Kunden"),
    t("More users upgrade on their own", "Mehr Nutzer upgraden von selbst"),
    t("New features get used, not ignored", "Neue Features werden genutzt statt ignoriert"),
    t("Fewer customers cancel", "Weniger Kunden kündigen"),
  ];
  return <OutcomeStrip label={t("What we aim for", "Unser Ziel")} outcomes={outcomes} />;
}

/** Under the hero: the outcomes a client wants from the service, as one running line. */
export function OutcomeStrip({ label, outcomes }: { label: string; outcomes: string[] }) {
  return (
    <section data-theme="dark" className="bg-background pb-8 pt-4 text-foreground md:pb-12 md:pt-6">
      <p className="t-label mb-5 text-center text-foreground/70">{label}</p>
      <ul className="sr-only">{outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
      <Marquee className="border-y border-foreground/10 py-6" seconds={60}>
        {outcomes.map((o) => (
          <span key={o} className="t-h4 flex items-center whitespace-nowrap text-foreground/80">
            {o}<span className="mx-7 text-[0.7em] text-accent md:mx-9">✦</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
