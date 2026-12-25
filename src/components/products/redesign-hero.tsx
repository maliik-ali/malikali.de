import { Star } from "lucide-react";
import { AuroraText } from "@/components/site/aurora-text";
import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { Ribbon } from "@/components/site/ribbon";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";

/** Hero of /redesign. */
export async function ProductRedesignHero() {
  const t = await getT();
  return (
    <ServiceHero
      eyebrow={t("For SaaS founders with more sign-ups than sales", "Für SaaS-Gründer mit mehr Registrierungen als Verkäufen")}
      title={t("Turn Free Users Into", "Aus Nutzern werden")}
      accent={t("Paying Customers", "zahlende Kunden")}
      sizeClass={t("sm:text-[calc(100cqw/8.5)]", "sm:text-[calc(100cqw/8.9)]")}
      accentClass={t("", "sm:block")}
      cta={t("Choose Your Result", "Ergebnis wählen")}
    >
      {t(
        "I find the screens where users drop off and redesign them. Your first result in 5–7 working days, at a fixed price. Late? You get your money back.",
        "Ich finde die Screens, an denen Nutzer abspringen, und gestalte sie neu. Ihr erstes Ergebnis in 5–7 Werktagen, zum Festpreis. Zu spät? Sie bekommen Ihr Geld zurück."
      )}
    </ServiceHero>
  );
}

type HeroProps = { eyebrow: string; title: string; accent: string; sizeClass: string; accentClass?: string; cta: string; children: React.ReactNode };

/**
 * Centered hero of every service page: who it is for, the result, one button to the offer. A dark rounded stage in both themes.
 * `sizeClass` sets the headline size from sm on, so its first line runs across the full content width.
 */
export async function ServiceHero({ eyebrow, title, accent, sizeClass, accentClass, cta, children }: HeroProps) {
  const t = await getT();
  return (
    <section data-theme="dark" className="bg-background p-2 text-foreground md:p-3">
      <div className="relative isolate flex flex-col justify-center overflow-hidden rounded-[24px] bg-[#050505] pb-16 pt-32 md:min-h-[min(calc(100dvh-1.5rem),940px)] md:rounded-[32px] md:pb-14 md:pt-28">
        {/* Same ribbon as the case study heroes (PageBanner), fainter because it runs behind the headline */}
        <Ribbon className="-z-10 opacity-55" />
        <div aria-hidden className="glow -left-[70px] top-[400px] -z-10 size-[192px] opacity-15" />
        <div className="container-site">
          <Reveal className="@container text-center">
            <p className="t-lead text-balance font-semibold text-foreground">
              {eyebrow}
            </p>
            <h1 className={cn("t-giant mt-4 text-balance leading-none tracking-[-0.035em] text-foreground normal-case", sizeClass)}>
              {title} <AuroraText className={accentClass}>{accent}</AuroraText>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="mx-auto mt-6 flex max-w-[720px] md:mt-9 flex-col items-center text-center">
            <p className="t-lead text-pretty text-muted-foreground">{children}</p>
            <PillButton href="#calculator" size="lg" className="mt-8">{cta}</PillButton>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-sm text-foreground/75">
              <span aria-hidden className="flex text-accent">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}
              </span>
              {t("5.0 client rating", "5,0 Kundenbewertung")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
