import type { Metadata } from "next";
import { Link } from "@/components/site/lang";
import { Check, X } from "lucide-react";
import { ModuleCalculator } from "@/components/products/module-calculator";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { BuyCta, Placeholder, ReviewWall, reviews, TrustBar } from "@/components/saas/bits";
import { ALL_FOUR_PRICE, MODULES_TOTAL, quickWins } from "@/content/offers";

import { getLang, pageMeta } from "@/lib/i18n-server";
import { eur as formatEur, tr, type Lang, type T } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = tr(await getLang());
  return pageMeta("/saas/more-paying-customers", {
    title: t("Get More Paying Customers: SaaS screen redesign in 5 days", "Mehr zahlende Kunden: SaaS-Screen-Redesign in 5 Tagen"),
    description: t(
      "Turn more trials into paying customers. New landing, onboarding, pricing or cancel screens in 5–7 days. Fixed price, no sales calls, on time or money back.",
      "Mehr Testnutzer werden zu zahlenden Kunden. Neue Landingpage-, Onboarding-, Preis- oder Kündigungs-Screens in 5–7 Tagen. Festpreis, keine Verkaufsgespräche, pünktlich oder Geld zurück."
    ),
    robots: { index: false, follow: false }, // preview until Ali launches it
  });
}

const BUY = "#checkout";
const fullPrice = MODULES_TOTAL;

const pains = (t: T) => [
  [t("Trials sign up, poke around, and leave", "Testnutzer registrieren sich, schauen sich um und gehen"), t("They never reach the moment where your product clicks, so the trial ends without a payment.", "Sie erreichen nie den Moment, in dem Ihr Produkt überzeugt, also endet der Test ohne Zahlung.")],
  [t("Your pricing page gets visits, not upgrades", "Ihre Preisseite bekommt Besuche, keine Upgrades"), t("Plans are hard to compare and the next step isn’t clear, so people wait for a sales call that never happens.", "Die Tarife sind schwer vergleichbar und der nächste Schritt ist unklar, also warten Interessenten auf einen Sales-Call, der nie stattfindet.")],
  [t("Customers cancel with one click", "Kunden kündigen mit einem Klick"), t("No reason asked, no pause, no better plan offered. Revenue you could have kept walks out the door.", "Kein Grund wird erfragt, keine Pause, kein passenderer Tarif angeboten. Umsatz, den Sie hätten halten können, geht verloren.")],
];

const stack = (t: T) => [
  [t("Redesigned screens in Figma", "Neu gestaltete Screens in Figma"), t("Desktop + mobile, built on your product and brand", "Desktop + Mobile, auf Basis Ihres Produkts und Ihrer Marke"), t("the core", "der Kern")],
  [t("Clickable prototype", "Klickbarer Prototyp"), t("Click through it, share it, test it with users", "Durchklicken, teilen, mit Nutzern testen"), t("included", "inklusive")],
  [t("UX notes for every change", "UX-Notizen zu jeder Änderung"), t("Why it changed and which problem it solves", "Warum sie gemacht wurde und welches Problem sie löst"), t("included", "inklusive")],
  [t("Developer-ready handoff", "Entwicklungsfertige Übergabe"), t("Specs, states and assets your team can build today", "Specs, Zustände und Assets, die Ihr Team sofort umsetzen kann"), t("included", "inklusive")],
  [t("10-minute video walkthrough", "10-minütiger Video-Walkthrough"), t("Recorded, so nobody needs a meeting", "Aufgezeichnet, damit niemand ein Meeting braucht"), t("included", "inklusive")],
  [t("1 revision round", "1 Korrekturrunde"), t("Change what doesn’t feel right", "Ändern, was noch nicht passt"), t("included", "inklusive")],
];

const steps = (t: T) => [
  [t("Choose & pay", "Wählen & bezahlen"), t("Pick your result below. You get an invoice and a short intake form.", "Wählen Sie unten Ihr Ergebnis. Sie erhalten eine Rechnung und ein kurzes Formular.")],
  [t("Fill the form", "Formular ausfüllen"), t("Product link, test login, your numbers, your goals. 10 minutes.", "Link zum Produkt, Test-Login, Ihre Zahlen, Ihre Ziele. 10 Minuten.")],
  [t("Get your screens", "Screens erhalten"), t("Figma file, prototype and video in 5–7 working days.", "Figma-Datei, Prototyp und Video in 5–7 Werktagen.")],
  [t("Review & ship", "Prüfen & umsetzen"), t("One revision round, then hand it to your developers.", "Eine Korrekturrunde, dann geht es an Ihre Entwickler.")],
];

const faq = (t: T, lang: Lang) => [
  [t("Do I need a call?", "Brauche ich einen Call?"), t("No. Everything runs through the intake form and Figma comments. You can book a call if you want, but you never have to.", "Nein. Alles läuft über das Formular und Kommentare in Figma. Sie können einen Call buchen, müssen aber nie.")],
  [t("How fast is it really?", "Wie schnell geht es wirklich?"), t("5 working days for Pricing & Checkout or Cancel Flow, 7 for Landing Page or Onboarding. The clock starts when your intake form is complete.", "5 Werktage für Preise & Checkout oder den Kündigungsprozess, 7 für Landingpage oder Onboarding. Die Frist beginnt, sobald Ihr Formular vollständig ist.")],
  [t("Do you build the screens too?", "Setzen Sie die Screens auch um?"), t("No, this is design. Your developers get a clean handoff. I’m happy to review the build.", "Nein, das ist reines Design. Ihre Entwickler bekommen eine saubere Übergabe. Gerne prüfe ich die Umsetzung.")],
  [t("We have no analytics. Does it still work?", "Wir haben keine Analytics. Geht das trotzdem?"), t("Yes. I work from your live product, a UX review and whatever numbers you have.", "Ja. Ich arbeite mit Ihrem Live-Produkt, einem UX-Review und den Zahlen, die Sie haben.")],
  [
    t("What does it cost in total?", "Was kostet es insgesamt?"),
    t(
      `Each result has a fixed price. 2–3 results get 10% off, all 4 cost ${formatEur(lang, ALL_FOUR_PRICE)} instead of ${formatEur(lang, fullPrice)}. Prices are plus VAT.`,
      `Jedes Ergebnis hat einen Festpreis. 2–3 Ergebnisse gibt es mit 10 % Rabatt, alle 4 kosten ${formatEur(lang, ALL_FOUR_PRICE)} statt ${formatEur(lang, fullPrice)}. Alle Preise zzgl. MwSt.`
    ),
  ],
  [t("What if I don’t like the result?", "Was, wenn mir das Ergebnis nicht gefällt?"), t("You get one revision round. And if the designs are late, you get your money back.", "Sie haben eine Korrekturrunde. Und wenn die Designs zu spät kommen, bekommen Sie Ihr Geld zurück.")],
  [t("Can you sign an NDA?", "Unterschreiben Sie eine NDA?"), t("Yes. Send it with your intake form.", "Ja. Schicken Sie sie einfach mit dem Formular.")],
  [t("Is this only for B2B SaaS?", "Ist das nur für B2B-SaaS?"), t("No. It works for B2B and B2C SaaS, web apps and platforms with sign-ups and paying users.", "Nein. Es passt für B2B- und B2C-SaaS, Web-Apps und Plattformen mit Registrierungen und zahlenden Nutzern.")],
];

export default async function MorePayingCustomersPage() {
  const lang = await getLang();
  const t = tr(lang);
  const eur = (n: number) => formatEur(lang, n);
  const QUICK_WINS = quickWins(t);
  return (
    <>
      <TrustBar />

      {/* 1–4 Hero: result + time, fear killer, video, CTA */}
      <section className="relative isolate overflow-hidden py-20 md:py-32">
        <div aria-hidden className="glow -left-20 top-40 -z-10 size-48" />
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <SectionTag>{t("For SaaS founders", "Für SaaS-Gründer")}</SectionTag>
            <h1 className="mt-6 font-display text-[clamp(44px,5.6vw,84px)] font-bold leading-[1.02] text-foreground">
              {t("Turn more trials into paying customers.", "Mehr Testnutzer zu zahlenden Kunden machen.")} <span className="text-accent">{t("New screens in 5 days.", "Neue Screens in 5 Tagen.")}</span>
            </h1>
            <p className="t-lead mt-6">{t("No sales calls. No 3-month agency project. One fixed price.", "Keine Verkaufsgespräche. Kein dreimonatiges Agenturprojekt. Ein Festpreis.")}</p>
            <BuyCta href={BUY} label={t("Choose your result", "Ergebnis wählen")} className="mt-10" />
          </Reveal>
          <Reveal delay={0.1}>
            <Placeholder className="aspect-video w-full" title={t("2-minute video", "2-Minuten-Video")} text={t("You on camera: the problem, one before/after, and how the product works. Record with Loom or Tella.", "Sie vor der Kamera: das Problem, ein Vorher/Nachher und wie das Produkt funktioniert. Aufnahme mit Loom oder Tella.")} />
          </Reveal>
        </div>
      </section>

      {/* 5 Proof numbers */}
      <section className="border-y border-foreground/10 bg-card">
        <div className="container-site grid grid-cols-2 md:grid-cols-4">
          {[["+15%", t("conversion after my EdTech redesign", "Conversion nach meinem EdTech-Redesign")], ["−30%", t("bounce rate, same project", "Absprungrate, gleiches Projekt")], ["132+", t("products designed", "gestaltete Produkte")], [t("10+ yrs", "10+ Jahre"), t("senior product design", "Senior Product Design")]].map(([v, l]) => (
            <div key={v} className="border-foreground/10 py-8 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
              <p className="font-display text-4xl font-bold text-accent md:text-5xl">{v}</p>
              <p className="mt-1 font-sans text-sm text-foreground/70">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pain */}
      <section className="py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Sound familiar?", "Kommt Ihnen das bekannt vor?")}</SectionTag>
            <h2 className="t-h2 mt-4 max-w-[1000px] text-foreground">{t("You don’t have a traffic problem. You have a screen problem.", "Sie haben kein Traffic-Problem. Sie haben ein Screen-Problem.")}</h2>
          </Reveal>
          <div className="mt-12 border-t border-foreground/10">
            {pains(t).map(([t, d], i) => (
              <Reveal key={t} className="grid gap-3 border-b border-foreground/10 py-8 md:grid-cols-[80px_1fr_1.2fr] md:gap-8">
                <span className="font-display text-4xl font-bold text-accent">0{i + 1}</span>
                <h3 className="font-display text-2xl font-bold text-foreground">{t}</h3>
                <p className="t-body">{d}</p>
              </Reveal>
            ))}
          </div>
          <BuyCta href={BUY} label={t("Fix my screens", "Meine Screens verbessern")} className="mt-12" />
        </div>
      </section>

      {/* Value stack + bonus */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Everything you get", "Alles, was Sie bekommen")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("In every result you order", "In jedem Ergebnis, das Sie bestellen")}</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <ul className="r-card border border-foreground/10 bg-background">
              {stack(t).map(([t, d, v]) => (
                <li key={t} className="flex items-start justify-between gap-6 border-b border-foreground/10 p-6 last:border-b-0">
                  <span className="flex min-w-0 gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-accent" strokeWidth={3} />
                    <span>
                      <span className="block font-display text-lg font-bold text-foreground">{t}</span>
                      <span className="block font-sans text-sm text-foreground/60">{d}</span>
                    </span>
                  </span>
                  <span className="shrink-0 font-sans text-xs uppercase tracking-[0.15em] text-foreground/50">{v}</span>
                </li>
              ))}
            </ul>
            <div className="r-card flex flex-col justify-between bg-primary p-8 text-primary-foreground md:p-10">
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">{t("Bonus with 2+ results", "Bonus ab 2 Ergebnissen")}</p>
                <h3 className="t-h3 mt-4">{QUICK_WINS.name}, {t("free", "gratis")}</h3>
                <p className="mt-2 font-sans text-base">{QUICK_WINS.text}. {t("Worth", "Wert")} {eur(QUICK_WINS.value)}.</p>
              </div>
              <div className="mt-8 border-t border-black/15 pt-6">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">{t("Best value", "Bester Preis")}</p>
                <p className="mt-2 font-display text-4xl font-bold">{t("All 4 results", "Alle 4 Ergebnisse")}: {eur(ALL_FOUR_PRICE)}</p>
                <p className="font-sans text-sm">{t("instead of", "statt")} {eur(fullPrice)}, {t("you save", "Sie sparen")} {eur(fullPrice - ALL_FOUR_PRICE)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Checkout (calculator) */}
      <section id="checkout" className="scroll-mt-16 py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Choose your result", "Ergebnis wählen")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Which result do you want first?", "Welches Ergebnis möchten Sie zuerst?")}</h2>
            <p className="t-body mt-4 max-w-[640px]">{t("Each result is a fixed set of screens with a fixed price. Pick one, or combine them and save.", "Jedes Ergebnis ist ein fester Satz an Screens zum Festpreis. Wählen Sie eines oder kombinieren Sie und sparen Sie.")}</p>
          </Reveal>
          <div className="mt-12"><ModuleCalculator /></div>
        </div>
      </section>

      {/* Before / after */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Before & after", "Vorher & nachher")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Same product. A different first impression.", "Gleiches Produkt. Ein anderer erster Eindruck.")}</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <Placeholder className="aspect-[4/3]" title={t("Before / after 1", "Vorher / nachher 1")} text={t("EdTech content page: cluttered vs. readability-first.", "EdTech-Inhaltsseite: überladen vs. auf Lesbarkeit optimiert.")} />
            <Placeholder className="aspect-[4/3]" title={t("Before / after 2", "Vorher / nachher 2")} text={t("Onboarding or dashboard from a SaaS project.", "Onboarding oder Dashboard aus einem SaaS-Projekt.")} />
            <Placeholder className="aspect-[4/3]" title={t("Before / after 3", "Vorher / nachher 3")} text={t("Pricing page or signup flow.", "Preisseite oder Registrierungsprozess.")} />
          </div>
          <Link href="/mtb" className="mt-8 inline-block font-sans font-semibold text-accent underline underline-offset-4">{t("Read the EdTech case study (+15% conversion)", "Zur EdTech-Fallstudie (+15 % Conversion)")}</Link>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 md:py-32">
        <div className="container-site grid gap-5 md:grid-cols-2">
          <Reveal className="r-card bg-primary p-8 text-primary-foreground md:p-10">
            <h2 className="t-h3">{t("This is for you if…", "Das passt zu Ihnen, wenn…")}</h2>
            <ul className="mt-6 space-y-3 font-sans text-base">
              {[t("You run a live SaaS with sign-ups and paying users", "Sie betreiben eine live SaaS mit Registrierungen und zahlenden Nutzern"), t("Some screens clearly lose you money", "Einige Screens kosten Sie sichtbar Geld"), t("You have developers to build the new designs", "Sie haben Entwickler, die die neuen Designs umsetzen"), t("You want results in days, not months", "Sie wollen Ergebnisse in Tagen, nicht Monaten")].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-1 size-4 shrink-0" strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="r-card border border-foreground/10 bg-card p-8 md:p-10">
            <h2 className="t-h3 text-foreground">{t("It’s not for you if…", "Das passt nicht, wenn…")}</h2>
            <ul className="mt-6 space-y-3 font-sans text-base text-foreground/70">
              {[t("You don’t have a product yet", "Sie haben noch kein Produkt"), t("You want the cheapest designer you can find", "Sie suchen den billigsten Designer"), t("You need someone full-time for months", "Sie brauchen jemanden für Monate in Vollzeit")].map((t) => (
                <li key={t} className="flex gap-3"><X className="mt-1 size-4 shrink-0 text-[#ff6b5e]" strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("How it works", "So funktioniert es")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Four steps. No meetings.", "Vier Schritte. Keine Meetings.")}</h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps(t).map(([t, d], i) => (
              <Reveal key={t} delay={0.06 * i} className="border-t-2 border-accent pt-6">
                <p className="font-display text-5xl font-bold text-foreground/15">0{i + 1}</p>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{t}</h3>
                <p className="t-body mt-2">{d}</p>
              </Reveal>
            ))}
          </ol>
          <BuyCta href={BUY} label={t("Start with step 1", "Mit Schritt 1 starten")} className="mt-12" />
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Reviews", "Bewertungen")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("What founders say", "Was Gründer sagen")}</h2>
          </Reveal>
          <div className="mt-12"><ReviewWall reviews={reviews(t)} /></div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="pb-20 md:pb-32">
        <div className="container-site">
          <Reveal className="r-card grid items-center gap-8 bg-primary p-8 text-primary-foreground md:grid-cols-[auto_1fr] md:p-14">
            <div className="grid size-36 place-items-center rounded-full border-2 border-black text-center font-display text-sm font-bold uppercase leading-tight">{t(<>On time<br />or money<br />back</>, <>Pünktlich<br />oder Geld<br />zurück</>)}</div>
            <div>
              <h2 className="t-h3">{t("The “On Time or It’s Free” Guarantee", "Die „Pünktlich oder kostenlos“-Garantie")}</h2>
              <p className="mt-3 max-w-[760px] font-sans text-base">{t("If your screens aren’t delivered within the promised working days after your intake form is complete, you get a full refund. One revision round is always included.", "Wenn Ihre Screens nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück. Eine Korrekturrunde ist immer inklusive.")}</p>
              <BuyCta href={BUY} label={t("Choose your result", "Ergebnis wählen")} dark className="mt-8" note="" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionTag>{t("FAQ", "FAQ")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Questions", "Fragen")}</h2>
            <BuyCta href={BUY} label={t("Choose your result", "Ergebnis wählen")} className="mt-10" />
          </Reveal>
          <div className="border-t border-foreground/10">
            {faq(t, lang).map(([q, a]) => (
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

      {/* Final CTA */}
      <section className="py-24 md:py-36">
        <div className="container-site flex flex-col items-center text-center">
          <h2 className="t-h2 max-w-[1000px] text-foreground">{t("Every week you wait, trials leave without paying.", "Jede Woche, die Sie warten, gehen Testnutzer, ohne zu zahlen.")}</h2>
          <BuyCta href={BUY} label={t("Choose your result", "Ergebnis wählen")} className="mt-10 items-center" />
        </div>
      </section>
    </>
  );
}
