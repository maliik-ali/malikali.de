import type { Metadata } from "next";
import { Link } from "@/components/site/lang";
import { Check } from "lucide-react";
import { PageBanner } from "@/components/site/page-banner";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { ModuleCalculator } from "@/components/products/module-calculator";

import { getT, pageMeta } from "@/lib/i18n-server";
import type { T } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/revenue-screen-redesign", {
    title: t("Get More Paying Customers: SaaS screen redesign", "Mehr zahlende Kunden: SaaS-Screen-Redesign"),
    description: t(
      "Fixed-price redesign of the SaaS screens that make you money: landing page, onboarding, pricing & checkout, cancel flow. 5–7 days, no sales calls.",
      "Redesign zum Festpreis für die SaaS-Screens, die Umsatz bringen: Landingpage, Onboarding, Preise & Checkout, Kündigungsprozess. 5–7 Tage, keine Verkaufsgespräche."
    ),
    robots: { index: false, follow: false }, // hidden until Ali launches it
  });
}

const facts = (t: T) => [
  [t("From €690", "Ab 690 €"), t("per module, fixed", "pro Modul, fest")],
  [t("5–7 days", "5–7 Tage"), t("per module", "pro Modul")],
  [t("0 calls", "0 Calls"), t("needed to start", "nötig für den Start")],
  [t("On time", "Pünktlich"), t("or your money back", "oder Geld zurück")],
];

const forYou = (t: T) => [
  t("You run a live SaaS with real users and sign-ups", "Sie betreiben eine live SaaS mit echten Nutzern und Registrierungen"),
  t("Some screens clearly lose you money, but you don’t need a full redesign", "Einige Screens kosten Sie sichtbar Geld, aber Sie brauchen kein komplettes Redesign"),
  t("You have developers (in-house or agency) to build the designs", "Sie haben Entwickler (intern oder Agentur), die die Designs umsetzen"),
];
const notForYou = (t: T) => [
  t("You don’t have a product yet", "Sie haben noch kein Produkt"),
  t("You want an ongoing designer for months (ask me about a retainer)", "Sie suchen einen Designer für viele Monate (fragen Sie nach einem Retainer)"),
];

const everyModule = (t: T) => [
  [t("Figma designs", "Figma-Designs"), t("Desktop and mobile, built on your current product and brand", "Desktop und Mobile, auf Basis Ihres aktuellen Produkts und Ihrer Marke")],
  [t("Clickable prototype", "Klickbarer Prototyp"), t("Click through it, share it with your team and test it with users", "Durchklicken, mit dem Team teilen und mit Nutzern testen")],
  [t("UX notes", "UX-Notizen"), t("Why each change was made, tied to the problem it solves", "Warum jede Änderung gemacht wurde und welches Problem sie löst")],
  [t("Developer handoff", "Übergabe an Entwickler"), t("Specs, states and assets your team can build straight away", "Specs, Zustände und Assets, die Ihr Team sofort umsetzen kann")],
  [t("Video walkthrough", "Video-Walkthrough"), t("A 10-minute recorded walkthrough of the new screens", "Eine 10-minütige Videoführung durch die neuen Screens")],
  [t("1 revision round", "1 Korrekturrunde"), t("Change what doesn’t feel right, included in the price", "Ändern, was noch nicht passt, im Preis enthalten")],
];

const steps = (t: T) => [
  [t("Choose & book", "Wählen & buchen"), t("Pick your modules below and book. You get an invoice and a short intake form.", "Wählen Sie unten Ihre Module und buchen Sie. Sie erhalten eine Rechnung und ein kurzes Formular.")],
  [t("Fill the form", "Formular ausfüllen"), t("Your product link, a test login, your current numbers and what should improve. 10 minutes.", "Link zum Produkt, ein Test-Login, Ihre aktuellen Zahlen und was besser werden soll. 10 Minuten.")],
  [t("Get your designs", "Designs erhalten"), t("Figma file, prototype and video walkthrough in 5–7 working days per module.", "Figma-Datei, Prototyp und Video-Walkthrough in 5–7 Werktagen pro Modul.")],
  [t("Review & ship", "Prüfen & umsetzen"), t("One revision round, then hand it to your developers.", "Eine Korrekturrunde, dann geht es an Ihre Entwickler.")],
];

const faq = (t: T) => [
  [t("Do I need a call to start?", "Brauche ich einen Call zum Start?"), t("No. Everything runs through the intake form and Figma comments. If you want a call, you can book one, but you don’t have to.", "Nein. Alles läuft über das Formular und Kommentare in Figma. Wenn Sie einen Call möchten, können Sie einen buchen, müssen aber nicht.")],
  [t("Do you build the screens too?", "Setzen Sie die Screens auch um?"), t("No, this is design. Your developers get a clear handoff with specs, states and assets. I can review the build if you like.", "Nein, das ist reines Design. Ihre Entwickler bekommen eine klare Übergabe mit Specs, Zuständen und Assets. Auf Wunsch prüfe ich die Umsetzung.")],
  [t("What if I need more than one module?", "Was, wenn ich mehr als ein Modul brauche?"), t("Pick several in the calculator. 2–3 modules get 10% off, all 4 results cost €3,490 instead of €4,460.", "Wählen Sie im Rechner mehrere aus. 2–3 Module gibt es mit 10 % Rabatt, alle 4 Ergebnisse kosten 3.490 € statt 4.460 €.")],
  [t("Which numbers should I share?", "Welche Zahlen soll ich teilen?"), t("Whatever you have: sign-ups, trial-to-paid, upgrade or churn rate. No analytics? No problem, I work from your product and a UX review.", "Was Sie haben: Registrierungen, Trial-to-Paid, Upgrade- oder Kündigungsrate. Keine Analytics? Kein Problem, ich arbeite mit Ihrem Produkt und einem UX-Review.")],
  [t("What does “on time or money back” mean?", "Was bedeutet „pünktlich oder Geld zurück“?"), t("If the designs aren’t delivered within the promised working days after your intake form is complete, you get a full refund.", "Wenn die Designs nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück.")],
  [t("Can you sign an NDA?", "Unterschreiben Sie eine NDA?"), t("Yes. Send it with the intake form.", "Ja. Schicken Sie sie einfach mit dem Formular.")],
];

export default async function RevenueScreenRedesignPage() {
  const t = await getT();
  return (
    <>
      <PageBanner tag={t("Product 01 · For SaaS founders", "Produkt 01 · Für SaaS-Gründer")} lines={t(["More paying", "customers"], ["Mehr zahlende", "Kunden"])} className="md:pb-20">
        <Reveal delay={0.15}>
          <p className="t-lead mt-10 max-w-[900px]">
            {t(
              "Turn the visitors and trials you already have into paying customers. Pick the result you want, and I redesign the screens behind it in 5–7 days. Fixed price, no sales calls.",
              "Machen Sie aus Ihren bestehenden Besuchern und Testnutzern zahlende Kunden. Wählen Sie das gewünschte Ergebnis, und ich gestalte die Screens dahinter in 5–7 Tagen neu. Festpreis, keine Verkaufsgespräche."
            )}
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-12 grid grid-cols-2 gap-px border border-foreground/10 bg-foreground/10 md:grid-cols-4">
          {facts(t).map(([v, l]) => (
            <div key={v} className="bg-background p-6">
              <p className="font-display text-2xl font-bold text-accent md:text-3xl">{v}</p>
              <p className="mt-1 font-sans text-sm text-foreground/70">{l}</p>
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <a href="#calculator" className="t-btn inline-flex h-14 items-center bg-primary px-8 text-primary-foreground transition-colors hover:bg-primary-hover hover:text-primary-hover-foreground">{t("Choose your result", "Ergebnis wählen")}</a>
        </Reveal>
      </PageBanner>

      <section className="py-20 md:py-32">
        <div className="container-site grid gap-5 md:grid-cols-2">
          <Reveal className="bg-primary p-8 text-primary-foreground md:p-10">
            <h2 className="t-h3">{t("This is for you if…", "Das passt zu Ihnen, wenn…")}</h2>
            <ul className="mt-6 space-y-3 font-sans text-base">
              {forYou(t).map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 size-4 shrink-0" strokeWidth={3} />{t}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="border border-foreground/10 bg-card p-8 md:p-10">
            <h2 className="t-h3 text-foreground">{t("It’s not for you if…", "Das passt nicht, wenn…")}</h2>
            <ul className="mt-6 space-y-3 font-sans text-base text-foreground/70">
              {notForYou(t).map((t) => <li key={t} className="flex gap-3"><span aria-hidden className="text-[#ff6b5e]">✕</span>{t}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="calculator" className="scroll-mt-24 bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Price calculator", "Preisrechner")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Which result do you want first?", "Welches Ergebnis möchten Sie zuerst?")}</h2>
            <p className="t-body mt-4 max-w-[640px]">{t("Each result is one module with its own screens and fixed price. Pick one or combine them.", "Jedes Ergebnis ist ein Modul mit eigenen Screens und Festpreis. Wählen Sie eines oder kombinieren Sie mehrere.")}</p>
          </Reveal>
          <div className="mt-12 md:mt-16"><ModuleCalculator /></div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Included in every module", "In jedem Modul enthalten")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("What you get", "Was Sie bekommen")}</h2>
          </Reveal>
          <div className="mt-12 grid gap-px border border-foreground/10 bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
            {everyModule(t).map(([t, d]) => (
              <Reveal key={t} className="bg-background p-8">
                <h3 className="font-display text-xl font-bold text-foreground">{t}</h3>
                <p className="t-body mt-2">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("How it works", "So funktioniert es")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Four steps. No meetings.", "Vier Schritte. Keine Meetings.")}</h2>
          </Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps(t).map(([t, d], i) => (
              <Reveal key={t} delay={0.06 * i} className="border-t-2 border-accent pt-6">
                <p className="font-display text-5xl font-bold text-foreground/15">0{i + 1}</p>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{t}</h3>
                <p className="t-body mt-2">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container-site grid gap-5 lg:grid-cols-2">
          <Reveal className="border border-foreground/10 bg-card p-8 md:p-12">
            <SectionTag>{t("Proof", "Beleg")}</SectionTag>
            <h2 className="t-h3 mt-6 text-foreground">{t("EdTech platform with 1M+ users", "EdTech-Plattform mit über 1 Mio. Nutzern")}</h2>
            <p className="t-body mt-3">{t("Cluttered pages, popups and confusing navigation made students leave. The redesign made content readable and opened a new premium revenue stream.", "Überladene Seiten, Pop-ups und verwirrende Navigation vertrieben die Schüler. Das Redesign machte die Inhalte lesbar und schuf eine neue Premium-Einnahmequelle.")}</p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div><p className="font-display text-5xl font-bold text-accent">+15%</p><p className="font-sans text-sm text-foreground/70">{t("conversion rate", "Conversion-Rate")}</p></div>
              <div><p className="font-display text-5xl font-bold text-accent">−30%</p><p className="font-sans text-sm text-foreground/70">{t("bounce rate", "Absprungrate")}</p></div>
            </div>
            <Link href="/mtb" className="mt-8 inline-block font-sans font-semibold text-accent underline underline-offset-4">{t("Read the case study", "Zur Fallstudie")}</Link>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center bg-primary p-8 text-primary-foreground md:p-12">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">{t("Guarantee", "Garantie")}</p>
            <h2 className="t-h3 mt-4">{t("On time, or your money back.", "Pünktlich, oder Geld zurück.")}</h2>
            <p className="mt-4 font-sans text-base">{t("If your designs aren’t delivered within the promised working days after your intake form is complete, you get a full refund. One revision round is always included.", "Wenn Ihre Designs nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück. Eine Korrekturrunde ist immer inklusive.")}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-card py-20 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionTag>{t("FAQ", "FAQ")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Questions", "Fragen")}</h2>
          </Reveal>
          <div className="border-t border-foreground/10">
            {faq(t).map(([q, a]) => (
              <details key={q} className="group border-b border-foreground/10">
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

      <section className="py-24 text-center md:py-36">
        <div className="container-site">
          <Reveal>
            <h2 className="t-h2 mx-auto max-w-[900px] text-foreground">{t("Fix the screens that cost you customers.", "Verbessern Sie die Screens, die Sie Kunden kosten.")}</h2>
            <a href="#calculator" className="t-btn mt-10 inline-flex h-14 items-center bg-primary px-8 text-primary-foreground transition-colors hover:bg-primary-hover hover:text-primary-hover-foreground">{t("Choose your result", "Ergebnis wählen")}</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
