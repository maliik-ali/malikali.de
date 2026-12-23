import { Star } from "lucide-react";
import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { Ribbon } from "@/components/site/ribbon";
import { getT } from "@/lib/i18n-server";
import { GoalDemo } from "./goal-demo";

/** Centered hero of /product-redesign: who it is for, the result, one button, then the two client goals as example screens. */
export async function ProductRedesignHero() {
  const t = await getT();
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-10 md:pb-28 md:pt-14">
      <Ribbon className="-z-10 opacity-50 [mask-image:linear-gradient(180deg,transparent_20%,black_55%)]" />
      <div className="container-site">
        <Reveal className="mx-auto max-w-[1040px] text-center">
          <p className="font-sans text-base font-semibold text-foreground md:text-lg">
            {t("For SaaS founders with plenty of sign-ups and too few paying customers", "Für SaaS-Gründer mit vielen Registrierungen und zu wenig zahlenden Kunden")}
          </p>
          <h1 className="mt-5 text-balance font-display text-[clamp(42px,6.6vw,92px)] font-bold uppercase leading-[1.02] tracking-[-0.01em] text-foreground">
            {t("Turn free users into", "Aus Gratis-Nutzern werden")} <span className="text-accent">{t("paying customers", "zahlende Kunden")}</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15} className="mx-auto mt-6 flex max-w-[720px] flex-col items-center text-center">
          <p className="text-pretty font-sans text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed">
            {t(
              "I redesign the screens where you lose them, in 5–7 working days per result. Fixed price, no sales calls, and your money back if I’m late.",
              "Ich gestalte die Screens neu, an denen Sie sie verlieren, in 5–7 Werktagen pro Ergebnis. Festpreis, keine Verkaufsgespräche und Geld zurück, wenn ich zu spät liefere."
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
        <Reveal delay={0.25} className="mx-auto mt-12 max-w-[1040px] md:mt-16">
          <GoalDemo />
        </Reveal>
      </div>
    </section>
  );
}
