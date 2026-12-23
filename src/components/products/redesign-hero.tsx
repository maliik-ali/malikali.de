import { Star } from "lucide-react";
import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { HeroRibbon } from "./redesign/hero-ribbon";

/** Centered hero of /product-redesign: who it is for, the result, one button. A dark rounded stage in both themes, like /offer. */
export async function ProductRedesignHero() {
  const t = await getT();
  return (
    <section data-theme="dark" className="bg-background p-2 text-foreground md:p-3">
      <div className="relative isolate flex flex-col justify-center overflow-hidden rounded-[24px] bg-[#050505] pb-20 pt-36 md:min-h-[min(calc(100dvh-1.5rem),940px)] md:rounded-[32px] md:pb-24 md:pt-40">
        <HeroRibbon className="absolute inset-0 -z-20 size-full" />
        {/* Darkens the ribbon behind the centered text and towards the bottom */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(62%_58%_at_50%_52%,rgb(5_5_5/0.72)_0%,rgb(5_5_5/0.55)_50%,transparent_100%),linear-gradient(0deg,rgb(5_5_5/0.9)_0%,transparent_40%)]" />
        <div className="container-site">
          <Reveal className="mx-auto max-w-[1040px] text-center">
            <p className="font-sans text-base font-semibold text-foreground md:text-lg">
              {t("For SaaS founders with plenty of sign-ups and too few paying customers", "Für SaaS-Gründer mit vielen Registrierungen und zu wenig zahlenden Kunden")}
            </p>
            <h1 className="mt-5 text-balance font-display text-[clamp(42px,6.6vw,92px)] font-bold leading-[1.04] tracking-[-0.03em] text-foreground">
              {t("Turn Free Users Into", "Aus Gratis-Nutzern werden")} <span className="text-accent">{t("Paying Customers", "zahlende Kunden")}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="mx-auto mt-6 flex max-w-[720px] flex-col items-center text-center">
            <p className="text-pretty font-sans text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed">
              {t(
                "I find the screens where users drop off and redesign them in 5–7 working days. Fixed price. Late? You get your money back.",
                "Ich finde die Screens, an denen Nutzer abspringen, und gestalte sie in 5–7 Werktagen neu. Festpreis. Zu spät? Sie bekommen Ihr Geld zurück."
              )}
            </p>
            <PillButton href="#calculator" size="lg" className="mt-8">{t("Choose your result", "Ergebnis wählen")}</PillButton>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-sm text-foreground/75">
              <span aria-hidden className="flex text-accent">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}
              </span>
              {t("5.0 client rating, 132+ projects, 10+ years in SaaS design", "5,0 Kundenbewertung, 132+ Projekte, 10+ Jahre SaaS-Design")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
