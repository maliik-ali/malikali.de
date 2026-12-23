import type { Metadata } from "next";
import { ModuleCalculator } from "@/components/products/module-calculator";
import { ProductRedesignHero } from "@/components/products/redesign-hero";
import { BeforeAfterSlider } from "@/components/products/redesign/before-after-slider";
import { IntroStrip } from "@/components/products/redesign/intro-strip";
import { LinkForm } from "@/components/products/redesign/link-form";
import { LostRevenue } from "@/components/products/redesign/lost-revenue";
import { Offer } from "@/components/products/redesign/offer";
import { OneDesigner } from "@/components/products/redesign/one-designer";
import { Process } from "@/components/products/redesign/process";
import { Proof } from "@/components/products/redesign/proof";
import { Head, Sheet } from "@/components/products/redesign/sheet";
import { Feedback, WhyMe } from "@/components/products/redesign/why";
import { PillButton } from "@/components/site/buttons";
import { Link } from "@/components/site/lang";
import { Reveal } from "@/components/site/reveal";
import { aboutImage } from "@/content/site";
import type { T } from "@/lib/i18n";
import { getT, pageMeta } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";

/*
 * Sales page: one offer, one action. Order follows the buying decision:
 * result → problem → proof → everything included with its value → what waiting costs → price → steps → trust → questions.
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

/** The two goals clients come with, in the words of a founder who sees the symptoms. */
const problems = (t: T) => [
  {
    title: t("New users never pay", "Neue Nutzer zahlen nie"),
    signs: [
      t("They sign up, click around and don’t come back", "Sie registrieren sich, klicken herum und kommen nicht wieder"),
      t("The trial ends before they see what your product can do for them", "Der Test endet, bevor sie den Nutzen Ihres Produkts sehen"),
      t("Your pricing page gets visits, but no upgrades", "Ihre Preisseite bekommt Besuche, aber keine Upgrades"),
    ],
    fix: t("I redesign the way to the first success, and ask for the payment right after it.", "Ich gestalte den Weg zum ersten Erfolg neu und platziere das Upgrade direkt danach."),
  },
  {
    title: t("Existing users never upgrade", "Bestandskunden upgraden nie"),
    signs: [
      t("You launched a new feature and almost nobody opens it", "Sie haben ein neues Feature gelauncht und kaum jemand öffnet es"),
      t("Loyal users still pay for the smallest plan", "Treue Nutzer zahlen noch immer den kleinsten Tarif"),
      t("When they cancel, your product just lets them go", "Wenn sie kündigen, lässt Ihr Produkt sie einfach gehen"),
    ],
    fix: t("I put the feature where they already work, let them try it, and make the upgrade the next step.", "Ich zeige das Feature dort, wo sie arbeiten, lasse sie es testen und mache das Upgrade zum nächsten Schritt."),
  },
];

const faq = (t: T) => [
  [t("Is this right for my product?", "Passt das zu meinem Produkt?"), t("Yes, if you have a live SaaS with real sign-ups and developers who can build the new screens. No, if you don’t have a product yet or need a full-time designer for months.", "Ja, wenn Sie eine live SaaS mit echten Registrierungen und Entwickler für die Umsetzung haben. Nein, wenn Sie noch kein Produkt haben oder monatelang einen Vollzeit-Designer brauchen.")],
  [t("Do I need a call to start?", "Brauche ich einen Call zum Start?"), t("No. Everything runs through the intake form and Figma comments. If you want a call, you can book one, but you don’t have to.", "Nein. Alles läuft über das Formular und Kommentare in Figma. Wenn Sie einen Call möchten, können Sie einen buchen, müssen aber nicht.")],
  [t("Do you build the screens too?", "Setzen Sie die Screens auch um?"), t("No, this is design. Your developers get a clear handoff with specs, states and assets. I can review the build if you like.", "Nein, das ist reines Design. Ihre Entwickler bekommen eine klare Übergabe mit Specs, Zuständen und Assets. Auf Wunsch prüfe ich die Umsetzung.")],
  [t("What if I need more than one result?", "Was, wenn ich mehr als ein Ergebnis brauche?"), t("Pick several in the calculator. 2–3 results get 10% off, all 4 results cost €3,490 instead of €4,460.", "Wählen Sie im Rechner mehrere aus. 2–3 Ergebnisse gibt es mit 10 % Rabatt, alle 4 Ergebnisse kosten 3.490 € statt 4.460 €.")],
  [t("Which numbers should I share?", "Welche Zahlen soll ich teilen?"), t("Whatever you have: sign-ups, trial-to-paid, upgrade or churn rate. No analytics? No problem, I work from your product and a UX review.", "Was Sie haben: Registrierungen, Trial-to-Paid, Upgrade- oder Kündigungsrate. Keine Analytics? Kein Problem, ich arbeite mit Ihrem Produkt und einem UX-Review.")],
  [t("What does “on time or money back” mean?", "Was bedeutet „pünktlich oder Geld zurück“?"), t("If the designs aren’t delivered within the promised working days after your intake form is complete, you get a full refund.", "Wenn die Designs nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück.")],
  [t("Can you sign an NDA?", "Unterschreiben Sie eine NDA?"), t("Yes. Send it with the intake form.", "Ja. Schicken Sie sie einfach mit dem Formular.")],
];

export default async function ProductRedesignPage() {
  const t = await getT();
  const caseFacts = [
    [t("Before", "Vorher"), t("Dense, hard-to-read pages buried under ads and popups. Users left within minutes.", "Dichte, schwer lesbare Seiten voller Werbung und Popups. Nutzer gingen nach wenigen Minuten.")],
    [t("After", "Nachher"), t("A calm, readability-first layout with clear hierarchy, simple navigation and no popups.", "Ein ruhiges, gut lesbares Layout mit klarer Hierarchie, einfacher Navigation und ohne Popups.")],
    [t("Result", "Ergebnis"), t("30% lower bounce rate and a 15% higher conversion rate.", "30 % weniger Absprünge und 15 % höhere Conversion-Rate.")],
  ];
  return (
    <>
      <ProductRedesignHero />
      <IntroStrip />

      <Sheet tone="dark">
        <div className="container-site">
          <Head n="01" label={t("Sound familiar?", "Kommt Ihnen das bekannt vor?")} title={t("Your SaaS works.", "Ihre SaaS funktioniert.")} tone={t("It just doesn’t convert.", "Sie verkauft nur nicht.")}>
            {t("Look at the signs. If you nod twice, your screens are losing you money.", "Achten Sie auf die Anzeichen. Wenn Sie zweimal nicken, kosten Ihre Screens Sie Geld.")}
          </Head>
          <div className="grid gap-3.5 md:grid-cols-2">
            {problems(t).map((p, i) => (
              <Reveal key={p.title} delay={0.08 * i} className="h-full">
                <article className="r-card flex h-full flex-col border border-foreground/10 bg-card p-7 md:p-10">
                  <h3 className="font-display text-[clamp(26px,2.7vw,38px)] font-medium leading-tight tracking-[-0.03em]">{p.title}</h3>
                  <ul className="mb-9 mt-6 divide-y divide-foreground/10 border-y border-foreground/10 font-sans text-base leading-relaxed text-foreground/80">
                    {p.signs.map((s) => <li key={s} className="py-3.5">{s}</li>)}
                  </ul>
                  <p className="r-inner mt-auto bg-primary p-5 font-sans text-base font-semibold leading-relaxed text-ink">{p.fix}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Sheet>

      <Proof />

      <Sheet tone="dark">
        <div className="container-site">
          <Head n="03" label={t("Before & after", "Vorher & nachher")} title={t("Same product.", "Gleiches Produkt.")} tone={t("A completely different first impression.", "Ein ganz anderer erster Eindruck.")}>
            {t("Users judge your product in seconds. Drag the slider to see what a redesign changes.", "Nutzer beurteilen Ihr Produkt in Sekunden. Ziehen Sie den Regler und sehen Sie, was ein Redesign verändert.")}
          </Head>
          <div className="grid items-center gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
            <Reveal>
              <BeforeAfterSlider />
              <p className="mt-3 font-sans text-sm text-foreground/65">{t("The old page is redrawn as a sketch. The new one is the real design.", "Die alte Seite ist als Skizze nachgezeichnet. Die neue ist das echte Design.")}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-foreground/65">{t("EdTech platform, 1M+ users", "EdTech-Plattform, über 1 Mio. Nutzer")}</p>
              <h3 className="mt-4 text-balance font-display text-[clamp(28px,2.9vw,42px)] font-medium leading-[1.08] tracking-[-0.035em]">{t("From cluttered pages to focused learning", "Von überladenen Seiten zu fokussiertem Lernen")}</h3>
              <dl className="mt-7 grid grid-cols-[88px_1fr] gap-x-4 gap-y-5 border-t border-foreground/15 pt-6 font-sans text-base leading-relaxed text-foreground/70">
                {caseFacts.map(([k, v], i) => (
                  <div key={k} className={cn("contents", i === caseFacts.length - 1 && "font-semibold text-foreground")}>
                    <dt className="font-display text-xs font-medium uppercase leading-[1.625rem] tracking-[0.16em]">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/mtb" target="_blank" className="mt-6 inline-block py-1 font-sans font-semibold text-accent underline-offset-4 hover:underline">{t("Read the case study", "Zur Fallstudie")} <span aria-hidden>→</span></Link>
            </Reveal>
          </div>
        </div>
      </Sheet>

      <Offer />
      <OneDesigner />

      <Sheet tone="paper">
        <div className="container-site">
          <Head n="06" label={t("Lost revenue calculator", "Umsatzrechner")} title={t("What is a confusing product", "Was kostet Sie ein verwirrendes Produkt")} tone={t("costing you every month?", "jeden Monat?")}>
            {t("Enter your own numbers. The calculation uses a +15% lift, the result of my EdTech case study.", "Geben Sie Ihre Zahlen ein. Die Rechnung nutzt +15 % Conversion, das Ergebnis meiner EdTech-Fallstudie.")}
          </Head>
          <Reveal><LostRevenue /></Reveal>
        </div>
      </Sheet>

      <Sheet tone="dark" id="calculator">
        <div className="container-site">
          <Head n="07" label={t("Choose your result", "Ergebnis wählen")} title={t("Which result", "Welches Ergebnis")} tone={t("do you want first?", "möchten Sie zuerst?")}>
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
      <Sheet tone="paper" className="md:pb-32">
        <div className="container-site">
          <Head n="11" label={t("Questions", "Fragen")} title={t("Questions", "Fragen")} tone={t("before you book.", "vor der Buchung.")} />
          <div className="mx-auto max-w-[860px] border-t border-foreground/15">
            {faq(t).map(([q, a]) => (
              <details key={q} className="group border-b border-foreground/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-medium text-foreground md:text-xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full text-2xl font-light transition-[rotate,background-color] inset-ring inset-ring-foreground/20 group-open:rotate-45 group-open:bg-primary">+</span>
                </summary>
                <p className="t-body pb-6 pr-14">{a}</p>
              </details>
            ))}
          </div>

          <div id="ask" className="mt-24 grid scroll-mt-8 items-start gap-10 border-t border-foreground/15 pt-20 md:mt-32 md:pt-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-12">
              <h2 className="t-h2 text-balance text-[clamp(36px,5vw,70px)] font-medium leading-[1.06] tracking-[-0.035em]">{t("Where is your product", "Wo verliert Ihr Produkt")} <span className="text-foreground/50">{t("losing customers?", "Kunden?")}</span></h2>
              <p className="mt-6 max-w-[480px] text-pretty font-sans text-lg leading-relaxed text-foreground/70">{t("Not sure which result you need? Send me your link. I look at your product and tell you which one I would fix first. Free, by email, no call.", "Nicht sicher, welches Ergebnis Sie brauchen? Schicken Sie mir Ihren Link. Ich sehe mir Ihr Produkt an und sage Ihnen, womit ich anfangen würde. Kostenlos, per E-Mail, ohne Call.")}</p>
              <p className="mt-6 flex items-center gap-3 font-sans text-foreground/70"><span aria-hidden className="size-2.5 rounded-full bg-[#3db24b] ring-4 ring-[#3db24b]/20" />{t("Reply within 24 hours, Mon–Fri, Stuttgart time", "Antwort innerhalb von 24 Stunden, Mo–Fr")}</p>
              <div className="mt-9 flex items-center gap-4 border-t border-foreground/15 pt-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={aboutImage} alt="" loading="lazy" className="size-16 shrink-0 rounded-full object-cover object-top" />
                <p className="font-sans text-foreground/70"><span className="block font-display text-lg font-semibold text-foreground">Malik Ali</span>{t("Senior Product Designer, MSc UX Design", "Senior Product Designer, M.Sc. UX Design")}</p>
              </div>
              <p className="mt-9 font-sans text-foreground/70">{t("Already know what you need?", "Sie wissen schon, was Sie brauchen?")}</p>
              <PillButton href="#calculator" size="lg" className="mt-3">{t("Choose your result", "Ergebnis wählen")}</PillButton>
            </Reveal>
            <Reveal delay={0.08}><LinkForm /></Reveal>
          </div>
        </div>
      </Sheet>
    </>
  );
}
