import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { Head, Sheet } from "./sheet";

/** Three short steps in one row, joined by a line. */
export async function Process() {
  const t = await getT();
  const steps = [
    { time: t("10 Minutes", "10 Minuten"), title: t("Book and fill in the form", "Buchen & Formular ausfüllen"), text: t("Choose your result. You get an invoice and a short form: product link, test login and what should improve.", "Wählen Sie Ihr Ergebnis. Sie erhalten eine Rechnung und ein kurzes Formular: Produktlink, Test-Login und was besser werden soll.") },
    { time: t("5–7 Working Days", "5–7 Werktage"), title: t("Redesign and prototype", "Redesign & Prototyp"), text: t("I study your product, redesign the screens for desktop and mobile, and link them into a clickable prototype.", "Ich analysiere Ihr Produkt, gestalte die Screens für Desktop und Mobile neu und verbinde sie zu einem klickbaren Prototyp.") },
    { time: t("Your Review", "Ihr Feedback"), title: t("Revise and hand off", "Korrigieren & übergeben"), text: t("You comment in Figma and I revise once. Your developers get specs, states, assets and a video walkthrough.", "Sie kommentieren in Figma, ich überarbeite einmal. Ihre Entwickler bekommen Specs, Zustände, Assets und ein Video.") },
  ];
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head label={t("How It Works", "So funktioniert es")} title={t("Three steps", "Drei Schritte")} tone={t("to screens that convert.", "zu Screens, die verkaufen.")}>
          {t("No calls needed. The clock starts when your form is complete.", "Kein Call nötig. Die Zeit läuft, sobald Ihr Formular vollständig ist.")}
        </Head>
        <ol className="grid md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={0.1 * i} className="relative h-full pb-12 pl-20 md:pb-0 md:pl-0 md:pr-10">
                {/* Line to the next step: down on phones, to the right from tablet up */}
                {i < steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-7 top-14 w-px bg-foreground/20 md:bottom-auto md:left-14 md:right-0 md:top-7 md:h-px md:w-auto" />}
                <span aria-hidden className="absolute left-0 top-0 grid size-14 place-items-center rounded-full bg-primary font-display text-xl font-semibold text-ink md:static">{i + 1}</span>
                <p className="t-label pt-1 text-primary md:mt-8 md:pt-0">{s.time}</p>
                <h3 className="t-h3 mt-3 text-balance">{s.title}</h3>
                <p className="mt-3 max-w-[40ch] text-pretty font-sans text-base leading-relaxed text-foreground/70">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Sheet>
  );
}
