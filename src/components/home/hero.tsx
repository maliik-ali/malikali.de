import { AuroraText } from "@/components/site/aurora-text";
import { CircleButton } from "@/components/site/buttons";
import { Rings, StarBurst } from "@/components/site/icons";
import { Reveal } from "@/components/site/reveal";
import { ScrollDrift } from "@/components/site/motion-bits";
import { Ribbon } from "@/components/site/ribbon";
import { SectionTag } from "@/components/site/section-tag";
import { heroVideo } from "@/content/site";
import { getT } from "@/lib/i18n-server";

export async function HomeHero() {
  const t = await getT();
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-20 md:min-h-[1190px] md:pt-[246px] md:pb-40">
      {/* Background video, lime tint, readability scrim, bottom fade */}
      <div aria-hidden className="absolute inset-0 -z-10 isolate bg-background">
        {/* Video + tint + scrim are dark-mode only; light mode keeps a clean white hero */}
        <ScrollDrift from={0} to={12} start="top top" className="absolute inset-0 light:hidden">
          <video src={heroVideo} autoPlay muted loop playsInline preload="metadata" className="size-full object-cover opacity-90" />
        </ScrollDrift>
        <div className="absolute inset-0 bg-primary opacity-90 mix-blend-color light:hidden" />
        <div className="absolute inset-0 light:hidden bg-[linear-gradient(90deg,rgb(var(--scrim)/0.82)_0%,rgb(var(--scrim)/0.5)_50%,rgb(var(--scrim)/0.15)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[260px] bg-gradient-to-b from-transparent to-background light:hidden" />
      </div>
      {/* Light mode: the About page ribbon animation instead of the video */}
      <Ribbon className="-z-10 hidden opacity-90 light:block" />
      <div aria-hidden className="glow -left-20 top-[325px] -z-10 size-40" />

      <div className="container-site">
        <Reveal>
          <SectionTag>{t("Hey There! I’m Malik", "Hallo! Ich bin Malik")}</SectionTag>
          <h1 className="t-giant mt-4 text-foreground">
            <span className="line-mask">
              <span data-line className="flex items-center gap-6">
                {t("Your SaaS", "Ihr SaaS-")}
                <StarBurst className="hidden size-[80px] shrink-0 animate-[spin_18s_linear_infinite] sm:block md:size-[113px]" />
              </span>
            </span>
            <span className="line-mask">
              <span data-line className="flex items-center gap-4 md:gap-5">
                <Rings className="hidden h-[64px] w-[290px] shrink-0 sm:block md:h-[82px] md:w-[372px]" />
                <AuroraText>{t("Partner", "Partner")}</AuroraText>
              </span>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="t-lead mt-10 max-w-[1126px]">
            {t(
              "I help startups and founders to redesign SaaS apps to turn more visitors into paying customers and keep existing users longer. Fixed price, delivered in days. From complex flows to scalable design systems, I make products easier to use, faster to understand, and built to grow.",
              "Ich helfe Startups und Gründern, ihre SaaS-Apps neu zu gestalten, damit mehr Besucher zu zahlenden Kunden werden und bestehende Nutzer länger bleiben. Zum Festpreis, geliefert in Tagen. Von komplexen Abläufen bis zu skalierbaren Design-Systemen: Ich mache Produkte einfacher zu bedienen, schneller zu verstehen und bereit für Wachstum."
            )}
          </p>
        </Reveal>
        <Reveal delay={0.25} className="mt-14">
          <CircleButton href="/contact">{t("Let’s talk", "Sprechen wir")}</CircleButton>
        </Reveal>
      </div>
    </section>
  );
}
