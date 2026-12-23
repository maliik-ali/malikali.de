import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Head, Sheet } from "./sheet";

/** Three steps as cards that stack on top of each other while scrolling (desktop). */
export async function Process() {
  const t = await getT();
  const steps = [
    { time: t("10 minutes", "10 Minuten"), title: t("Book & fill in the form", "Buchen & Formular ausfüllen"), text: t("Choose your result. You get an invoice and a short form: product link, test login and what should improve.", "Wählen Sie Ihr Ergebnis. Sie erhalten eine Rechnung und ein kurzes Formular: Produktlink, Test-Login und was besser werden soll."), look: "bg-[#161616] inset-ring inset-ring-white/10" },
    { time: t("5–7 working days", "5–7 Werktage"), title: t("Redesign & prototype", "Redesign & Prototyp"), text: t("I study your product, redesign the screens for desktop and mobile, and link them into a clickable prototype.", "Ich analysiere Ihr Produkt, gestalte die Screens für Desktop und Mobile neu und verbinde sie zu einem klickbaren Prototyp."), look: "bg-[#1d1d1d] inset-ring inset-ring-white/10" },
    { time: t("Your review", "Ihr Feedback"), title: t("Revise & hand off", "Korrigieren & übergeben"), text: t("You comment in Figma and I revise once. Your developers get specs, states, assets and a video walkthrough.", "Sie kommentieren in Figma, ich überarbeite einmal. Ihre Entwickler bekommen Specs, Zustände, Assets und ein Video."), look: "bg-primary text-ink" },
  ];
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head n="08" label={t("How it works", "So funktioniert es")} title={t("Three steps", "Drei Schritte")} tone={t("to screens that convert.", "zu Screens, die verkaufen.")}>
          {t("No calls needed. The clock starts when your form is complete.", "Kein Call nötig. Die Zeit läuft, sobald Ihr Formular vollständig ist.")}
        </Head>
        <ol className="grid gap-5">
          {steps.map((s, i) => {
            const lime = i === 2;
            return (
              <li key={s.title} className={cn("r-card grid items-end gap-6 p-7 md:sticky md:min-h-[360px] md:grid-cols-[1fr_1.1fr] md:gap-8 md:p-13", s.look)} style={{ top: 40 + i * 24 }}>
                <div>
                  <p className={cn("font-display text-xs font-medium uppercase tracking-[0.2em]", lime ? "text-ink/75" : "text-primary")}>{s.time}</p>
                  <h3 className="mt-5 text-balance font-display text-[clamp(34px,4.4vw,62px)] font-medium leading-none tracking-[-0.045em]">{s.title}</h3>
                </div>
                <div>
                  <p aria-hidden className={cn("mb-5 hidden text-right font-display text-[clamp(90px,10vw,150px)] font-light leading-[0.8] tracking-[-0.06em] md:block", lime ? "text-ink/15" : "text-white/10")}>0{i + 1}</p>
                  <p className={cn("max-w-[480px] text-pretty font-sans text-base leading-relaxed md:text-lg md:leading-relaxed", lime ? "text-ink/80" : "text-white/70")}>{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Sheet>
  );
}
