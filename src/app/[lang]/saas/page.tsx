import type { Metadata } from "next";
import { AuroraText } from "@/components/site/aurora-text";
import { Link } from "@/components/site/lang";
import { BadgeCheck, Gauge, TrendingUp } from "lucide-react";
import { PillButton } from "@/components/site/buttons";
import { getProjects } from "@/lib/content";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { ProductCards } from "@/components/products/product-cards";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { ReviewWall, reviews, TrustBar } from "@/components/saas/bits";
import { aboutImage, site } from "@/content/site";
import { getLang, getT, pageMeta } from "@/lib/i18n-server";
import { tr, type T } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/saas", {
    title: t("SaaS design products: fixed price, no sales calls", "SaaS-Designprodukte: Festpreis, keine Verkaufsgespräche"),
    description: t(
      "Pick the result you want for your SaaS: more paying customers, faster shipping, BFSG-ready accessibility. Fixed price, delivered in days.",
      "Wählen Sie das Ergebnis für Ihre SaaS: mehr zahlende Kunden, schnellere Releases, Barrierefreiheit nach BFSG. Festpreis, geliefert in Tagen."
    ),
    robots: { index: false, follow: false }, // preview until Ali launches it
  });
}

const pillars = (t: T) => [
  { icon: TrendingUp, title: t("Convert More", "Mehr konvertieren"), text: t("Turn the visitors and trials you already have into paying customers.", "Machen Sie aus Ihren bestehenden Besuchern und Testnutzern zahlende Kunden."), href: "/redesign" },
  { icon: Gauge, title: t("Ship Faster", "Schneller liefern"), text: t("Give your developers one clear design system, so new features go out faster.", "Geben Sie Ihren Entwicklern ein klares Design-System, damit neue Features schneller live gehen."), href: "#products" },
  { icon: BadgeCheck, title: t("Stay Compliant", "Rechtssicher bleiben"), text: t("Make your product accessible and BFSG-ready before a client or a law asks for it.", "Machen Sie Ihr Produkt barrierefrei und BFSG-konform, bevor ein Kunde oder das Gesetz es verlangt."), href: "#products" },
];

export default async function SaasStorePage() {
  const lang = await getLang();
  const t = tr(lang);
  const projects = await getProjects(lang);
  return (
    <>
      <TrustBar />

      <section className="relative isolate overflow-hidden py-24 md:py-36">
        <div aria-hidden className="glow -left-20 top-40 -z-10 size-48" />
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Malik Ali · SaaS UX/UI Designer", "Malik Ali · SaaS UX/UI Designer")}</SectionTag>
            <h1 className="t-giant mt-6 max-w-[1150px] max-[400px]:text-[14vw] text-foreground">{t("Better Screens.", "Bessere Screens.")} <AuroraText>{t("More Paying Customers.", "Mehr zahlende Kunden.")}</AuroraText></h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="t-lead mt-8 max-w-[860px]">{t("Design products for SaaS founders. Pick the result you want, pay a fixed price, and get your new screens in days. No sales calls, no 3-month agency project.", "Designprodukte für SaaS-Gründer. Wählen Sie Ihr Ergebnis, zahlen Sie einen Festpreis und erhalten Sie Ihre neuen Screens in wenigen Tagen. Keine Verkaufsgespräche, kein dreimonatiges Agenturprojekt.")}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-12 flex flex-wrap gap-4">
            <PillButton href="#products" size="lg">{t("See products", "Produkte ansehen")}</PillButton>
            <PillButton href="#work" size="lg" tone="outline">{t("View my work", "Meine Arbeiten")}</PillButton>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-foreground/10">
        <div className="container-site grid md:grid-cols-3">
          {pillars(t).map((p, i) => (
            <Reveal key={p.title} delay={0.06 * i} className="border-foreground/10 py-10 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
              <Link href={p.href} className="group block">
                <p.icon className="size-8 text-accent" strokeWidth={1.6} />
                <h2 className="t-h3 mt-6 text-foreground group-hover:text-accent">{p.title}</h2>
                <p className="t-body mt-2">{p.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ProductCards />

      <section id="work" className="scroll-mt-20 bg-card py-24 md:py-36">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Proof", "Belege")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("SaaS Products I’ve Redesigned", "SaaS-Produkte, die ich neu gestaltet habe")}</h2>
          </Reveal>
          <div className="mt-12 md:mt-16"><PortfolioGrid list={projects} /></div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Reviews", "Bewertungen")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("What Founders Say", "Was Gründer sagen")}</h2>
          </Reveal>
          <div className="mt-12 md:mt-16"><ReviewWall reviews={reviews(t)} /></div>
        </div>
      </section>

      <section className="bg-card py-24 md:py-36">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[320px_1fr]">
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={aboutImage} alt="Malik Ali" loading="lazy" className="r-card aspect-[4/5] w-full max-w-[320px] object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionTag>{t("Who You Work With", "Mit wem Sie arbeiten")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("One Senior Designer. No Agency Layers.", "Ein Senior Designer. Keine Agentur-Ebenen.")}</h2>
            <p className="t-body mt-6 max-w-[720px]">{t("I’m Malik, a senior SaaS product designer in Stuttgart with 10+ years of experience and an MSc in UX Design. I’ve designed 132+ products used by over 1M people. Every product here is delivered by me personally.", "Ich bin Malik, Senior SaaS Product Designer in Stuttgart mit über 10 Jahren Erfahrung und einem M.Sc. in UX Design. Ich habe über 132 Produkte gestaltet, die von mehr als 1 Mio. Menschen genutzt werden. Jedes Produkt hier liefere ich persönlich.")}</p>
            <Link href="/about" className="mt-6 inline-block font-sans font-semibold text-accent underline underline-offset-4">{t("More about me", "Mehr über mich")}</Link>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site"><div className="r-card flex flex-col items-start justify-between gap-4 border border-foreground/10 p-8 md:flex-row md:items-center">
          <div>
            <p className="t-h4 text-foreground">{t("Need Help Choosing?", "Hilfe bei der Auswahl?")}</p>
            <p className="t-body">{t("Email me what you want to improve, and I’ll tell you which product fits. No call needed.", "Schreiben Sie mir, was Sie verbessern möchten, und ich sage Ihnen, welches Produkt passt. Ganz ohne Call.")}</p>
          </div>
          <PillButton href={`mailto:${site.email}?subject=${encodeURIComponent(t("Which product fits my SaaS?", "Welches Produkt passt zu meiner SaaS?"))}`} size="lg" tone="outline" className="shrink-0">{t("Email support", "E-Mail schreiben")}</PillButton>
        </div></div>
      </section>
    </>
  );
}
