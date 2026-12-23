import { getT } from "@/lib/i18n-server";
import { Marquee } from "./sheet";

/** Under the hero: the outcomes a client wants from this service, as one running line. */
export async function IntroStrip() {
  const t = await getT();
  const outcomes = [
    t("More Trials Become Paying Customers", "Mehr Testnutzer werden zahlende Kunden"),
    t("More Users Upgrade on Their Own", "Mehr Nutzer upgraden von selbst"),
    t("New Features Get Used, Not Ignored", "Neue Features werden genutzt statt ignoriert"),
    t("Fewer Customers Cancel", "Weniger Kunden kündigen"),
  ];
  return (
    <section data-theme="dark" className="bg-background pb-8 pt-4 text-foreground md:pb-12 md:pt-6">
      <p className="t-label mb-5 text-center text-foreground/70">{t("What You Get", "Was Sie bekommen")}</p>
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
