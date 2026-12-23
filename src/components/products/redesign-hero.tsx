import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { Ribbon } from "@/components/site/ribbon";
import { SectionTag } from "@/components/site/section-tag";
import { getT } from "@/lib/i18n-server";
import { GoalDemo } from "./goal-demo";

/** Hero of /product-redesign: the promise on the left, the two client goals as example screens on the right. */
export async function ProductRedesignHero() {
  const t = await getT();
  const facts = [
    [t("From €690", "Ab 690 €"), t("per result, fixed price", "pro Ergebnis, Festpreis")],
    [t("5–7 days", "5–7 Tage"), t("per result", "pro Ergebnis")],
    [t("0 calls", "0 Calls"), t("needed to start", "nötig für den Start")],
    [t("On time", "Pünktlich"), t("or your money back", "oder Geld zurück")],
  ];
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      <Ribbon className="-z-10 opacity-60 lg:[mask-image:linear-gradient(90deg,rgb(0_0_0/0.25)_25%,black_65%)]" />
      <div aria-hidden className="glow -left-[70px] top-[400px] -z-10 size-[192px]" />
      <div className="container-site">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <Reveal>
              <SectionTag>{t("Product Redesign for SaaS", "Produkt-Redesign für SaaS")}</SectionTag>
              <h1 className="mt-5 font-display text-[clamp(42px,5.3vw,76px)] font-bold uppercase text-balance leading-[1.04] tracking-[-0.01em] text-foreground">
                {t("Turn free users into", "Aus Gratis-Nutzern werden")} <span className="text-accent">{t("paying customers", "zahlende Kunden")}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[600px] text-pretty font-sans text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed">
                {t(
                  "New users sign up, look around and leave. Loyal users never open the feature you just launched. I redesign the screens where you lose them, so more people pay and more people upgrade.",
                  "Neue Nutzer registrieren sich, schauen sich um und gehen wieder. Treue Nutzer öffnen Ihr neues Feature nie. Ich gestalte die Screens neu, an denen Sie sie verlieren, damit mehr Menschen zahlen und upgraden."
                )}
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-9 flex flex-wrap gap-3">
              <PillButton href="#calculator" size="lg">{t("Choose your result", "Ergebnis wählen")}</PillButton>
              <PillButton href="#included" size="lg" tone="outline">{t("What you get", "Was Sie bekommen")}</PillButton>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <GoalDemo />
          </Reveal>
        </div>

        <Reveal delay={0.3} className="mt-14 md:mt-20">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-foreground/15 pt-8 md:grid-cols-4">
            {facts.map(([v, l]) => (
              <div key={v} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 font-sans text-sm text-foreground/70">{l}</dt>
                <dd className="font-display text-2xl font-bold text-foreground md:text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
