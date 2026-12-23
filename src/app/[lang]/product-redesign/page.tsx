import type { Metadata } from "next";
import { ModuleCalculator } from "@/components/products/module-calculator";
import { ProductRedesignHero } from "@/components/products/redesign-hero";
import { IntroStrip } from "@/components/products/redesign/intro-strip";
import { LinkForm } from "@/components/products/redesign/link-form";
import { LostRevenue } from "@/components/products/redesign/lost-revenue";
import { Offer } from "@/components/products/redesign/offer";
import { OneDesigner } from "@/components/products/redesign/one-designer";
import { Problems } from "@/components/products/redesign/problems";
import { Process } from "@/components/products/redesign/process";
import { Projects } from "@/components/products/redesign/projects";
import { Proof } from "@/components/products/redesign/proof";
import { Head, Sheet } from "@/components/products/redesign/sheet";
import { Feedback, WhyMe } from "@/components/products/redesign/why";
import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { aboutImage } from "@/content/site";
import type { T } from "@/lib/i18n";
import { getT, pageMeta } from "@/lib/i18n-server";

/*
 * Sales page: one offer, one action. Order follows the buying decision:
 * result → problem → proof → everything included with its value → what waiting costs → price → steps → trust → questions.
 * Backgrounds are only black, white and light grey, and dark and light take turns.
 * The section designs come from /offer, picked by Ali; the texts belong to this offer.
 * Only true claims here: no invented deadlines, spots or numbers.
 */

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/product-redesign", {
    title: t("Product Redesign for SaaS: Get More Paying Customers", "Produkt-Redesign für SaaS: Mehr zahlende Kunden"),
    description: t(
      "Fixed-price redesign of the SaaS screens that make you money: landing page, onboarding, pricing & checkout, cancel flow. 5–7 days, no sales calls.",
      "Redesign zum Festpreis für die SaaS-Screens, die Umsatz bringen: Landingpage, Onboarding, Preise & Checkout, Kündigungsprozess. 5–7 Tage, keine Verkaufsgespräche."
    ),
    robots: { index: false, follow: false }, // hidden until Ali launches it
  });
}

const faq = (t: T) => [
  [t("Is this right for your product?", "Passt das zu Ihrem Produkt?"), t("Yes, if you have a live SaaS with real sign-ups and developers who can build the new screens. No, if you don’t have a product yet or need a full-time designer for months.", "Ja, wenn Sie eine live SaaS mit echten Registrierungen und Entwickler für die Umsetzung haben. Nein, wenn Sie noch kein Produkt haben oder monatelang einen Vollzeit-Designer brauchen.")],
  [t("Do you need a call to start?", "Brauchen Sie einen Call zum Start?"), t("No. Everything runs through the intake form and Figma comments. If you want a call, you can book one, but you don’t have to.", "Nein. Alles läuft über das Formular und Kommentare in Figma. Wenn Sie einen Call möchten, können Sie einen buchen, müssen aber nicht.")],
  [t("Is development included?", "Ist die Umsetzung enthalten?"), t("No, this is design. Your developers get a clear handoff with specs, states and assets. I can review the build if you like.", "Nein, das ist reines Design. Ihre Entwickler bekommen eine klare Übergabe mit Specs, Zuständen und Assets. Auf Wunsch prüfe ich die Umsetzung.")],
  [t("What if you need more than one result?", "Was, wenn Sie mehr als ein Ergebnis brauchen?"), t("Pick several in the calculator. 2–3 results get 10% off, all 4 results cost €3,490 instead of €4,460.", "Wählen Sie im Rechner mehrere aus. 2–3 Ergebnisse gibt es mit 10 % Rabatt, alle 4 Ergebnisse kosten 3.490 € statt 4.460 €.")],
  [t("Which numbers should you share?", "Welche Zahlen sollten Sie teilen?"), t("Whatever you have: sign-ups, trial-to-paid, upgrade or churn rate. No analytics? No problem, I work from your product and a UX review.", "Was Sie haben: Registrierungen, Trial-to-Paid, Upgrade- oder Kündigungsrate. Keine Analytics? Kein Problem, ich arbeite mit Ihrem Produkt und einem UX-Review.")],
  [t("What does “on time or money back” mean?", "Was bedeutet „pünktlich oder Geld zurück“?"), t("If the designs aren’t delivered within the promised working days after your intake form is complete, you get a full refund.", "Wenn die Designs nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück.")],
  [t("Is an NDA possible?", "Ist eine NDA möglich?"), t("Yes. Send it with the intake form.", "Ja. Schicken Sie sie einfach mit dem Formular.")],
];

export default async function ProductRedesignPage() {
  const t = await getT();
  return (
    <>
      <ProductRedesignHero />
      <IntroStrip />

      <Problems />
      <Proof />

      <Projects />
      <Offer />
      <OneDesigner />

      <Sheet tone="dark">
        <div className="container-site">
          <Head label={t("Lost Revenue Calculator", "Umsatzrechner")} title={t("What Is a Confusing Product", "Was kostet Sie ein verwirrendes Produkt")} tone={t("Costing You Every Month?", "jeden Monat?")}>
            {t("Enter your own numbers. The calculation uses a +15% lift, the result of my EdTech case study.", "Geben Sie Ihre Zahlen ein. Die Rechnung nutzt +15 % Conversion, das Ergebnis meiner EdTech-Fallstudie.")}
          </Head>
          <Reveal><LostRevenue /></Reveal>
        </div>
      </Sheet>

      <Sheet tone="grey" id="calculator">
        <div className="container-site">
          <Head label={t("Choose Your Result", "Ergebnis wählen")} title={t("Which Result", "Welches Ergebnis")} tone={t("Do You Want First?", "möchten Sie zuerst?")}>
            {t("Take the one that hurts most, or combine them and pay less.", "Nehmen Sie das dringendste oder kombinieren Sie und zahlen Sie weniger.")}
          </Head>
          <ModuleCalculator initial="onboarding" />
        </div>
      </Sheet>

      <Process />
      <WhyMe />

      <Sheet tone="dark">
        <Feedback />
      </Sheet>

      {/* Questions, then the form for visitors who can't decide */}
      <Sheet tone="grey" className="md:pb-32">
        <div className="container-site">
          <Head label={t("Questions", "Fragen")} title={t("Questions", "Fragen")} tone={t("Before You Book.", "vor der Buchung.")} />
          <div className="mx-auto max-w-[860px] border-t border-foreground/15">
            {faq(t).map(([q, a]) => (
              <details key={q} className="group border-b border-foreground/15">
                <summary className="t-h4 flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full text-2xl font-light transition-[rotate,background-color] inset-ring inset-ring-foreground/20 group-open:rotate-45 group-open:bg-primary">+</span>
                </summary>
                <p className="t-body pb-6 pr-14">{a}</p>
              </details>
            ))}
          </div>

          <div id="ask" className="mt-24 grid scroll-mt-8 items-start gap-10 border-t border-foreground/15 pt-20 md:mt-32 md:pt-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-12">
              <h2 className="t-h2 text-balance">{t("Where Is Your Product", "Wo verliert Ihr Produkt")} <span className="text-foreground/50">{t("Losing Customers?", "Kunden?")}</span></h2>
              <p className="t-lead mt-6 max-w-[480px] text-pretty text-foreground/70">{t("Not sure which result you need? Send me your link. I look at your product and tell you which one I would fix first. Free, by email, no call.", "Nicht sicher, welches Ergebnis Sie brauchen? Schicken Sie mir Ihren Link. Ich sehe mir Ihr Produkt an und sage Ihnen, womit ich anfangen würde. Kostenlos, per E-Mail, ohne Call.")}</p>
              <p className="mt-6 flex items-center gap-3 font-sans text-foreground/70"><span aria-hidden className="size-2.5 rounded-full bg-[#3db24b] ring-4 ring-[#3db24b]/20" />{t("Reply within 24 hours, Mon–Fri, Stuttgart time", "Antwort innerhalb von 24 Stunden, Mo–Fr")}</p>
              <div className="mt-9 flex items-center gap-4 border-t border-foreground/15 pt-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={aboutImage} alt="" loading="lazy" className="size-16 shrink-0 rounded-full object-cover object-top" />
                <p className="font-sans text-foreground/70"><span className="t-h4 block text-foreground">Malik Ali</span>{t("Senior Product Designer, MSc UX Design", "Senior Product Designer, M.Sc. UX Design")}</p>
              </div>
              <p className="mt-9 font-sans text-foreground/70">{t("Already know what you need?", "Sie wissen schon, was Sie brauchen?")}</p>
              <PillButton href="#calculator" size="lg" className="mt-3">{t("Choose Your Result", "Ergebnis wählen")}</PillButton>
            </Reveal>
            <Reveal delay={0.08}><LinkForm /></Reveal>
          </div>
        </div>
      </Sheet>
    </>
  );
}
