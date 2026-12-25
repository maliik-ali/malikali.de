import type { Metadata } from "next";
import { ProductRedesignHero } from "@/components/products/redesign-hero";
import { AskIntro } from "@/components/products/redesign/ask-intro";
import { IntroStrip } from "@/components/products/redesign/intro-strip";
import { Guarantee } from "@/components/products/redesign/guarantee";
import { LinkForm } from "@/components/products/redesign/link-form";
import { Offer } from "@/components/products/redesign/offer";
import { OneDesigner } from "@/components/products/redesign/one-designer";
import { Problems } from "@/components/products/redesign/problems";
import { Process } from "@/components/products/redesign/process";
import { Projects } from "@/components/products/redesign/projects";
import { Proof } from "@/components/products/redesign/proof";
import { Head, Sheet } from "@/components/products/redesign/sheet";
import { Reveal } from "@/components/site/reveal";
import type { T } from "@/lib/i18n";
import { getT, pageMeta } from "@/lib/i18n-server";

/*
 * Sales page: one offer, one action. Order follows the buying decision:
 * result → problem → what it costs → the work → numbers and reviews → who does it → steps → choose, price and guarantee → questions.
 * Backgrounds are only black, white and light grey, and dark and light take turns.
 * The section designs come from /offer, picked by Ali; the texts belong to this offer.
 * Only true claims here: no invented deadlines, spots or numbers.
 */

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/redesign", {
    title: t("Product Redesign for SaaS: Get More Paying Customers", "Produkt-Redesign für SaaS: Mehr zahlende Kunden"),
    description: t(
      "Fixed-price redesign of the SaaS screens that make you money: landing page, onboarding, pricing & checkout, cancel flow. 5–7 days, no sales calls.",
      "Redesign zum Festpreis für die SaaS-Screens, die Umsatz bringen: Landingpage, Onboarding, Preise & Checkout, Kündigungsprozess. 5–7 Tage, keine Verkaufsgespräche."
    ),
    robots: { index: false, follow: false }, // hidden until Ali launches it
  });
}

const faq = (t: T) => [
  [t("Is this right for your product?", "Passt das zu Ihrem Produkt?"), t("Yes, if you have a live SaaS with real sign-ups and developers who can build the new screens. No, if you don’t have a product yet or need a full-time designer for months.", "Ja, wenn Ihre SaaS schon online ist, sich echte Nutzer registrieren und Sie Entwickler für die Umsetzung haben. Nein, wenn Sie noch kein Produkt haben oder monatelang einen Vollzeit-Designer brauchen.")],
  [t("Will this really bring me more customers?", "Bringt mir das wirklich mehr Kunden?"), t("That is what every screen I design is made for. When people see the value of your product sooner and the next step is clear, more of them pay. My redesign of an EdTech platform raised its conversion rate by 15%. If your plan costs €49 a month, 3 new customers pay back any single result within a year. How much you gain depends on your traffic and your price, so send me your link and I tell you which screen to fix first.", "Genau dafür ist jeder Screen gemacht, den ich gestalte. Wenn Nutzer den Wert Ihres Produkts früher sehen und der nächste Schritt klar ist, zahlen mehr von ihnen. Mein Redesign einer EdTech-Plattform hat die Conversion-Rate um 15 % gesteigert. Kostet Ihr Tarif 49 € im Monat, bringen 3 neue Kunden den Preis für jedes einzelne Ergebnis in einem Jahr wieder ein. Wie viel Sie gewinnen, hängt von Ihrem Traffic und Ihrem Preis ab. Schicken Sie mir Ihren Link, und ich sage Ihnen, welchen Screen Sie zuerst verbessern sollten.")],
  [t("What are the free quick fixes?", "Was sind die kostenlosen schnellen Verbesserungen?"), t("Small improvements on your other screens that your team can ship within a week. You get 3 with one result and 10 with two or more.", "Kleine Verbesserungen auf Ihren anderen Screens, die Ihr Team in einer Woche umsetzen kann. Bei einem Ergebnis bekommen Sie 3, ab zwei Ergebnissen 10.")],
  [t("Do you need a call to start?", "Brauchen Sie einen Call zum Start?"), t("No. Everything runs through the intake form and Figma comments. If you want a call, you can book one, but you don’t have to.", "Nein. Alles läuft über das Formular und Kommentare in Figma. Wenn Sie einen Call möchten, können Sie einen buchen, müssen aber nicht.")],
  [t("Is development included?", "Ist die Umsetzung enthalten?"), t("The fixed price covers design. Your developers get a clear handoff with specs, states and assets. I can review the build if you like.", "Der Festpreis deckt das Design ab. Ihre Entwickler bekommen eine klare Übergabe mit Specs, Zuständen und Assets. Auf Wunsch prüfe ich die Umsetzung.")],
  [t("What do I need from you?", "Was brauche ich von Ihnen?"), t("Your product link, a test login and any numbers you have: sign-ups, trial-to-paid, upgrade or churn rate. No analytics? No problem, I work from your product and a UX review.", "Ihren Produktlink, einen Test-Login und alle Zahlen, die Sie haben: Registrierungen, Trial-to-Paid, Upgrade- oder Kündigungsrate. Keine Analytics? Kein Problem, ich arbeite mit Ihrem Produkt und einem UX-Review.")],
  [t("Is an NDA possible?", "Ist eine NDA möglich?"), t("Yes. Send it with the intake form.", "Ja. Schicken Sie sie einfach mit dem Formular.")],
];

export default async function ProductRedesignPage() {
  const t = await getT();
  return (
    <>
      <ProductRedesignHero />
      <IntroStrip />

      <Problems />
      {/* Lost Revenue Calculator (lost-revenue.tsx) hidden on 2026-12-24 at Ali's request */}
      <Projects />
      <Proof />
      <OneDesigner />
      <Process />
      <Offer />

      <Sheet tone="dark">
        <div className="container-site">
          <Head label={t("Questions", "Fragen")} title={t("Questions", "Fragen")} tone={t("before you book.", "vor der Buchung.")} />
          <div className="mx-auto max-w-[860px] border-t border-foreground/15">
            {faq(t).map(([q, a]) => (
              <details key={q} className="group border-b border-foreground/15">
                <summary className="t-h4 flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full text-2xl font-light transition-[rotate,background-color] inset-ring inset-ring-foreground/20 group-open:rotate-45 group-open:bg-primary group-open:text-ink">+</span>
                </summary>
                <p className="t-body pb-6 pr-14">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </Sheet>

      <Guarantee />

      {/* For visitors who can't decide, and the last step after "Book now" */}
      <Sheet tone="white" id="ask" className="md:pb-32">
        <div className="container-site">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-12">
              <AskIntro />
              <p className="mt-6 flex items-center gap-3 font-sans text-foreground/70"><span aria-hidden className="size-2.5 rounded-full bg-[#3db24b] ring-4 ring-[#3db24b]/20" />{t("Reply within 24 hours, Mon–Fri, Germany time", "Antwort innerhalb von 24 Stunden, Mo⁠–⁠Fr")}</p>
              <div className="mt-9 flex items-center gap-4 border-t border-foreground/15 pt-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/malik-ali-portrait.webp" alt="" width={256} height={256} loading="lazy" className="size-16 shrink-0 rounded-full object-cover" />
                <p className="font-sans text-foreground/70"><span className="t-h4 block text-foreground">Malik Ali</span>Senior Product Designer</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}><LinkForm /></Reveal>
          </div>
        </div>
      </Sheet>
    </>
  );
}
