import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Head, Sheet } from "./sheet";

/** Three steps as cards that stack on top of each other while scrolling (desktop). */
export async function Process() {
  const t = await getT();
  const steps = [
    { time: t("10 Minutes", "10 Minuten"), title: t("Book & Fill in the Form", "Buchen & Formular ausfüllen"), text: t("Choose your result. You get an invoice and a short form: product link, test login and what should improve.", "Wählen Sie Ihr Ergebnis. Sie erhalten eine Rechnung und ein kurzes Formular: Produktlink, Test-Login und was besser werden soll."), look: "bg-[#161616] inset-ring inset-ring-white/10" },
    { time: t("5–7 Working Days", "5–7 Werktage"), title: t("Redesign & Prototype", "Redesign & Prototyp"), text: t("I study your product, redesign the screens for desktop and mobile, and link them into a clickable prototype.", "Ich analysiere Ihr Produkt, gestalte die Screens für Desktop und Mobile neu und verbinde sie zu einem klickbaren Prototyp."), look: "bg-[#1d1d1d] inset-ring inset-ring-white/10" },
    { time: t("Your Review", "Ihr Feedback"), title: t("Revise & Hand Off", "Korrigieren & übergeben"), text: t("You comment in Figma and I revise once. Your developers get specs, states, assets and a video walkthrough.", "Sie kommentieren in Figma, ich überarbeite einmal. Ihre Entwickler bekommen Specs, Zustände, Assets und ein Video."), look: "bg-primary text-ink" },
  ];
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head n="08" label={t("How It Works", "So funktioniert es")} title={t("Three Steps", "Drei Schritte")} tone={t("to Screens That Convert.", "zu Screens, die verkaufen.")}>
          {t("No calls needed. The clock starts when your form is complete.", "Kein Call nötig. Die Zeit läuft, sobald Ihr Formular vollständig ist.")}
        </Head>
        <ol className="grid gap-5">
          {steps.map((s, i) => {
            const lime = i === 2;
            return (
              <li key={s.title} className={cn("r-card grid items-end gap-6 p-7 md:sticky md:min-h-[360px] md:grid-cols-[1fr_1.1fr] md:gap-8 md:p-13", s.look)} style={{ top: 40 + i * 24 }}>
                <div>
                  <p className={cn("t-label", lime ? "text-ink/75" : "text-primary")}>{s.time}</p>
                  <h3 className="t-h3 mt-5 text-balance">{s.title}</h3>
                </div>
                <div>
                  <p aria-hidden className={cn("mb-5 hidden text-right font-display text-[clamp(90px,10vw,150px)] font-light leading-[0.8] tracking-[-0.06em] md:block", lime ? "text-ink/15" : "text-white/10")}>0{i + 1}</p>
                  <p className={cn("t-lead max-w-[480px] text-pretty", lime ? "text-ink/80" : "text-white/70")}>{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Sheet>
  );
}
