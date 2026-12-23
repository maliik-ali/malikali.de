import type { Metadata } from "next";
import { Check, Star } from "lucide-react";
import { ProductRedesignHero } from "@/components/products/redesign-hero";
import { ModuleCalculator } from "@/components/products/module-calculator";
import { PillButton } from "@/components/site/buttons";
import { Link } from "@/components/site/lang";
import { Reveal } from "@/components/site/reveal";
import { ALL_FOUR_PRICE, modules, MODULES_TOTAL, quickWins } from "@/content/offers";
import { testimonials } from "@/content/site";
import { eur as formatEur, tr, type T } from "@/lib/i18n";
import { getLang, getT, pageMeta } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";

/*
 * Sales page: one offer, one action. Order follows the buying decision:
 * result → problem → why it is easy → everything included with its value → proof → price → guarantee → questions.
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

const compare = (t: T) => [
  [t("Price", "Preis"), t("An estimate that can grow", "Eine Schätzung, die wachsen kann"), t("Fixed, from €690", "Fest, ab 690 €")],
  [t("Start", "Start"), t("Calls, a brief, a proposal", "Calls, Briefing, Angebot"), t("One form, 10 minutes", "Ein Formular, 10 Minuten")],
  [t("Delivery", "Lieferung"), t("Weeks or months", "Wochen oder Monate"), t("5–7 working days per result", "5–7 Werktage pro Ergebnis")],
  [t("Your time", "Ihre Zeit"), t("Regular meetings", "Regelmäßige Meetings"), t("Comments in Figma", "Kommentare in Figma")],
  [t("If it’s late", "Bei Verspätung"), t("You wait", "Sie warten"), t("You get your money back", "Sie bekommen Ihr Geld zurück")],
];

const included = (t: T) => [
  t("Desktop and mobile screens in Figma", "Desktop- und Mobile-Screens in Figma"),
  t("Clickable prototype for your team and users", "Klickbarer Prototyp für Team und Nutzer"),
  t("A note for every change: what problem it solves", "Eine Notiz zu jeder Änderung: welches Problem sie löst"),
  t("Specs, states and assets for your developers", "Specs, Zustände und Assets für Ihre Entwickler"),
  t("10-minute video walkthrough", "10-minütiger Video-Walkthrough"),
  t("1 revision round", "1 Korrekturrunde"),
];

const steps = (t: T) => [
  [t("Choose and book", "Wählen und buchen"), t("You get an invoice and a short intake form.", "Sie erhalten eine Rechnung und ein kurzes Formular.")],
  [t("Fill in the form", "Formular ausfüllen"), t("Product link, test login and what should improve. 10 minutes.", "Produktlink, Test-Login und was besser werden soll. 10 Minuten.")],
  [t("Get your screens", "Screens erhalten"), t("Figma file, prototype and video, ready for your developers.", "Figma-Datei, Prototyp und Video, fertig für Ihre Entwickler.")],
];

/** Reviews that speak to conversion, speed and quality; full list in testimonials.json. */
const reviewNames = ["Andrew Bennet", "Andreas Schneider", "Ismail Metaich"];

const faq = (t: T) => [
  [t("Is this right for my product?", "Passt das zu meinem Produkt?"), t("Yes, if you have a live SaaS with real sign-ups and developers who can build the new screens. No, if you don’t have a product yet or need a full-time designer for months.", "Ja, wenn Sie eine live SaaS mit echten Registrierungen und Entwickler für die Umsetzung haben. Nein, wenn Sie noch kein Produkt haben oder monatelang einen Vollzeit-Designer brauchen.")],
  [t("Do I need a call to start?", "Brauche ich einen Call zum Start?"), t("No. Everything runs through the intake form and Figma comments. If you want a call, you can book one, but you don’t have to.", "Nein. Alles läuft über das Formular und Kommentare in Figma. Wenn Sie einen Call möchten, können Sie einen buchen, müssen aber nicht.")],
  [t("Do you build the screens too?", "Setzen Sie die Screens auch um?"), t("No, this is design. Your developers get a clear handoff with specs, states and assets. I can review the build if you like.", "Nein, das ist reines Design. Ihre Entwickler bekommen eine klare Übergabe mit Specs, Zuständen und Assets. Auf Wunsch prüfe ich die Umsetzung.")],
  [t("What if I need more than one result?", "Was, wenn ich mehr als ein Ergebnis brauche?"), t("Pick several in the calculator. 2–3 results get 10% off, all 4 results cost €3,490 instead of €4,460.", "Wählen Sie im Rechner mehrere aus. 2–3 Ergebnisse gibt es mit 10 % Rabatt, alle 4 Ergebnisse kosten 3.490 € statt 4.460 €.")],
  [t("Which numbers should I share?", "Welche Zahlen soll ich teilen?"), t("Whatever you have: sign-ups, trial-to-paid, upgrade or churn rate. No analytics? No problem, I work from your product and a UX review.", "Was Sie haben: Registrierungen, Trial-to-Paid, Upgrade- oder Kündigungsrate. Keine Analytics? Kein Problem, ich arbeite mit Ihrem Produkt und einem UX-Review.")],
  [t("What does “on time or money back” mean?", "Was bedeutet „pünktlich oder Geld zurück“?"), t("If the designs aren’t delivered within the promised working days after your intake form is complete, you get a full refund.", "Wenn die Designs nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück.")],
  [t("Can you sign an NDA?", "Unterschreiben Sie eine NDA?"), t("Yes. Send it with the intake form.", "Ja. Schicken Sie sie einfach mit dem Formular.")],
];

const Title = ({ children, sub, className }: { children: React.ReactNode; sub?: React.ReactNode; className?: string }) => (
  <Reveal className={cn("mx-auto max-w-[900px] text-center", className)}>
    <h2 className="t-h2 text-balance text-foreground md:text-[clamp(44px,4.6vw,64px)]">{children}</h2>
    {sub && <p className="t-lead mx-auto mt-5 max-w-[680px] text-balance">{sub}</p>}
  </Reveal>
);

async function Cta() {
  const t = await getT();
  return (
    <div className="mt-12 flex justify-center">
      <PillButton href="#calculator" size="lg">{t("Choose your result", "Ergebnis wählen")}</PillButton>
    </div>
  );
}

export default async function ProductRedesignPage() {
  const lang = await getLang();
  const t = tr(lang);
  const eur = (n: number) => formatEur(lang, n);
  const bonus = quickWins(t);
  const quotes = testimonials(t).filter((r) => reviewNames.includes(r.name));
  return (
    <>
      <ProductRedesignHero />

      {/* Problem: the two goals, seen from the symptoms */}
      <section className="bg-card py-20 md:py-28">
        <div className="container-site">
          <Title sub={t("Look at the signs. If you nod twice, your screens are losing you money.", "Achten Sie auf die Anzeichen. Wenn Sie zweimal nicken, kosten Ihre Screens Sie Geld.")}>
            {t("Which one sounds like your SaaS?", "Was davon klingt nach Ihrer SaaS?")}
          </Title>
          <div className="mx-auto mt-12 grid max-w-[1040px] gap-5 md:mt-16 md:grid-cols-2">
            {problems(t).map((p, i) => (
              <Reveal key={p.title} delay={0.08 * i} className="r-card flex flex-col border border-foreground/10 bg-background p-7 md:p-10">
                <h3 className="t-h3 text-foreground">{p.title}</h3>
                <ul className="mt-5 space-y-3 font-sans text-base leading-relaxed text-foreground/80">
                  {p.signs.map((s) => <li key={s} className="flex gap-3"><span aria-hidden className="mt-[11px] h-0.5 w-3 shrink-0 bg-foreground/40" />{s}</li>)}
                </ul>
                <p className="mt-auto pt-7 font-sans text-base font-semibold leading-relaxed text-accent">{p.fix}</p>
              </Reveal>
            ))}
          </div>
          <Cta />
        </div>
      </section>

      {/* Why saying yes is easy: price, effort, time and risk next to the usual way */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <Title>{t("New screens without the agency project", "Neue Screens ohne Agenturprojekt")}</Title>
          <Reveal className="mx-auto mt-12 max-w-[900px] md:mt-16">
            <table className="w-full border-separate border-spacing-0 text-left font-sans text-sm sm:text-base">
              <thead>
                <tr className="font-display text-base font-semibold sm:text-lg">
                  <td className="w-[22%]" />
                  <th scope="col" className="p-3 align-bottom font-semibold text-foreground/70 sm:p-5">{t("Typical agency project", "Typisches Agenturprojekt")}</th>
                  <th scope="col" className="rounded-t-[22px] bg-primary p-3 align-bottom font-semibold text-primary-foreground sm:p-5">{t("Product Redesign", "Produkt-Redesign")}</th>
                </tr>
              </thead>
              <tbody>
                {compare(t).map(([k, them, me], i, all) => (
                  <tr key={k}>
                    <th scope="row" className="border-t border-foreground/15 py-4 pr-2 font-semibold text-foreground sm:py-5">{k}</th>
                    <td className="border-t border-foreground/15 p-3 text-foreground/70 sm:p-5">{them}</td>
                    <td className={cn("border-t border-black/15 bg-primary p-3 font-semibold text-primary-foreground sm:p-5", i === all.length - 1 && "rounded-b-[22px]")}>{me}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Value stack: every part with its own price, then the bundle price */}
      <section id="included" className="scroll-mt-8 bg-card py-20 md:py-28">
        <div className="container-site">
          <Title sub={t("One redesign for the whole way from first visit to loyal customer.", "Ein Redesign für den ganzen Weg vom ersten Besuch bis zum treuen Kunden.")}>
            {t("Here is everything you get", "Das bekommen Sie alles")}
          </Title>
          <Reveal className="r-card mx-auto mt-12 max-w-[820px] overflow-hidden border border-foreground/10 bg-background md:mt-16">
            <ul className="px-6 pt-3 md:px-10 md:pt-5">
              {modules(t).map((m) => (
                <li key={m.id} className="flex items-start justify-between gap-6 border-b border-foreground/10 py-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">{m.name}</h3>
                    <p className="mt-1 font-sans text-base text-foreground/70">{m.screen}: {m.outcome}</p>
                  </div>
                  <p className="shrink-0 font-display text-xl font-semibold text-foreground">{eur(m.price)}</p>
                </li>
              ))}
              <li className="flex items-start justify-between gap-6 border-b border-foreground/10 py-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-accent">{t("Bonus", "Bonus")}: {bonus.name}</h3>
                  <p className="mt-1 font-sans text-base text-foreground/70">{bonus.text}</p>
                </div>
                <p className="shrink-0 text-right font-display text-xl font-semibold text-accent">{t("Free", "Gratis")}<span className="block font-sans text-sm font-normal text-foreground/70">{t("worth", "Wert")} {eur(bonus.value)}</span></p>
              </li>
            </ul>
            <div className="px-6 py-7 md:px-10">
              <p className="font-display text-lg font-semibold text-foreground">{t("Included with every result", "In jedem Ergebnis enthalten")}</p>
              <ul className="mt-4 grid gap-x-8 gap-y-3 font-sans text-base text-foreground/80 sm:grid-cols-2">
                {included(t).map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" strokeWidth={3} />{x}</li>)}
              </ul>
            </div>
            <div className="bg-primary px-6 py-9 text-center text-primary-foreground md:px-10 md:py-11">
              <p className="font-sans text-lg">{t("Bought one by one", "Einzeln gekauft")}: <s>{eur(MODULES_TOTAL)}</s></p>
              <p className="mt-2 font-display text-[clamp(60px,9vw,104px)] font-bold leading-none">{eur(ALL_FOUR_PRICE)}</p>
              <p className="mt-3 font-sans text-lg font-semibold">{t("All 4 results, bonus included. You save", "Alle 4 Ergebnisse inklusive Bonus. Sie sparen")} {eur(MODULES_TOTAL - ALL_FOUR_PRICE)}.</p>
              <PillButton href="#all-results" size="lg" tone="ink" className="mt-7">{t("Get all 4 results", "Alle 4 Ergebnisse")}</PillButton>
              <p className="mt-5 font-sans text-base">
                <a href="#calculator" className="font-semibold underline underline-offset-4 hover:no-underline focus-visible:outline-ink">{t("I only need one, from €690", "Ich brauche nur eines, ab 690 €")}</a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Proof */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <Title sub={t("Two redesigns, same approach: find where people drop off, then fix that screen.", "Zwei Redesigns, gleicher Ansatz: herausfinden, wo Nutzer abspringen, und genau diesen Screen verbessern.")}>
            {t("It has worked before", "Es hat schon funktioniert")}
          </Title>
          <Reveal className="mx-auto mt-12 grid max-w-[1040px] text-center md:mt-16 md:grid-cols-2">
            {[
              ["+15%", t("conversion rate, and 30% fewer bounces, on a German EdTech platform with 1M+ users", "Conversion-Rate und 30 % weniger Absprünge auf einer deutschen EdTech-Plattform mit über 1 Mio. Nutzern"), "/mtb"],
              ["+30%", t("conversion rate after the redesign of a SaaS design agency’s website", "Conversion-Rate nach dem Redesign der Website einer SaaS-Designagentur"), "/sag"],
            ].map(([n, text, href], i) => (
              <div key={href} className={cn("px-4 py-8 md:px-12 md:py-2", i > 0 && "border-t border-foreground/15 md:border-l md:border-t-0")}>
                <p className="font-display text-[clamp(72px,9vw,120px)] font-bold leading-none text-accent">{n}</p>
                <p className="mx-auto mt-4 max-w-[380px] text-pretty font-sans text-lg leading-relaxed text-foreground/80">{text}</p>
                <Link href={href} target="_blank" className="mt-4 inline-block py-1 font-sans text-base font-semibold text-foreground underline underline-offset-4 hover:text-accent">{t("See the case study", "Zur Fallstudie")}</Link>
              </div>
            ))}
          </Reveal>
          <div className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-3">
            {quotes.map((r, i) => (
              <Reveal key={r.name} delay={0.08 * i} className="h-full">
                <figure className="r-card flex h-full flex-col border border-foreground/10 bg-card p-7 md:p-8">
                  <span role="img" aria-label={t("5 out of 5 stars", "5 von 5 Sternen")} className="flex text-accent">
                    {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="size-4 fill-current" />)}
                  </span>
                  <blockquote lang="en" className="mt-4 font-sans text-base leading-relaxed text-foreground/85">“{r.quote}”</blockquote>
                  <figcaption className="mt-auto pt-6 font-sans text-sm text-foreground/65">
                    <span className="block text-base font-semibold text-foreground">{r.name}</span>{r.role.replace("🚀 ", "")}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Price */}
      <section id="calculator" className="scroll-mt-0 bg-card py-20 md:py-28">
        <div className="container-site">
          <Title sub={t("Take the one that hurts most, or combine them and pay less.", "Nehmen Sie das dringendste oder kombinieren Sie und zahlen Sie weniger.")}>
            {t("Which result do you want first?", "Welches Ergebnis möchten Sie zuerst?")}
          </Title>
          <div className="mt-12 md:mt-16"><ModuleCalculator initial="onboarding" /></div>
          <Reveal className="mt-16 md:mt-20">
            <h3 className="t-h3 text-center text-foreground">{t("What happens after you book", "So geht es nach der Buchung weiter")}</h3>
            <ol className="mx-auto mt-8 grid max-w-[1040px] gap-8 md:grid-cols-3">
              {steps(t).map(([title, text], i) => (
                <li key={title} className="text-center">
                  <span className="mx-auto grid size-11 place-items-center rounded-full border border-accent font-display text-lg font-bold text-accent">{i + 1}</span>
                  <p className="mt-4 font-display text-xl font-bold text-foreground">{title}</p>
                  <p className="mx-auto mt-1 max-w-[280px] text-pretty font-sans text-base leading-relaxed text-foreground/75">{text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <Reveal className="r-card mx-auto max-w-[1040px] bg-primary px-6 py-14 text-center text-primary-foreground md:px-16 md:py-20">
            <h2 className="t-h2 text-balance md:text-[clamp(44px,4.6vw,64px)]">{t("On time, or your money back", "Pünktlich, oder Geld zurück")}</h2>
            <p className="mx-auto mt-5 max-w-[660px] text-pretty font-sans text-lg leading-relaxed">
              {t(
                "If your screens aren’t delivered within the promised working days after your intake form is complete, you get a full refund. The risk of a delay is mine, not yours.",
                "Wenn Ihre Screens nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück. Das Risiko einer Verspätung trage ich, nicht Sie."
              )}
            </p>
            <PillButton href="#calculator" size="lg" tone="ink" className="mt-9">{t("Choose your result", "Ergebnis wählen")}</PillButton>
          </Reveal>
        </div>
      </section>

      {/* FAQ: centered column, left-aligned text */}
      <section className="bg-card py-20 md:py-28">
        <div className="container-site">
          <Title>{t("Questions before you book", "Fragen vor der Buchung")}</Title>
          <div className="mx-auto mt-12 max-w-[820px] border-t border-foreground/15">
            {faq(t).map(([q, a]) => (
              <details key={q} className="group border-b border-foreground/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-semibold text-foreground md:text-xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="text-2xl text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="t-body pb-6 pr-10">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-site">
          <Title sub={t("Fixed price from €690. New screens in 5–7 working days. On time, or your money back.", "Festpreis ab 690 €. Neue Screens in 5–7 Werktagen. Pünktlich, oder Geld zurück.")}>
            {t("Fix the screen that costs you customers", "Verbessern Sie den Screen, der Sie Kunden kostet")}
          </Title>
          <Cta />
        </div>
      </section>
    </>
  );
}
