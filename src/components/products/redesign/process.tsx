import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { StepPicture, type StepPictureProps } from "./process-pictures";
import { Head, Sheet } from "./sheet";

/** The three steps of /redesign. */
export async function Process() {
  const t = await getT();
  const steps: Step[] = [
    { picture: { kind: "form", ask: t("What should improve?", "Was soll besser werden?"), answer: t("More paying customers", "Mehr zahlende Kunden") }, time: t("10 minutes", "10 Minuten"), title: t("Book and fill in the form", "Buchen & Formular ausfüllen"), text: t("Choose your result. You get an invoice and a short form: product link, test login and what should improve.", "Wählen Sie Ihr Ergebnis. Sie erhalten eine Rechnung und ein kurzes Formular: Produktlink, Test-Login und was besser werden soll.") },
    { picture: { kind: "redesign" }, time: t("5–7 working days", "5–7 Werktage"), title: t("Redesign and prototype", "Redesign & Prototyp"), text: t("I study your product, redesign the screens for desktop and mobile, and link them into a clickable prototype.", "Ich analysiere Ihr Produkt, gestalte die Screens für Desktop und Mobile neu und verbinde sie zu einem klickbaren Prototyp.") },
    { picture: { kind: "review", comment: t("Can we show the yearly plan first?", "Können wir das Jahresabo zuerst zeigen?") }, time: t("Your review", "Ihr Feedback"), title: t("Revise and hand off", "Korrigieren & übergeben"), text: t("You comment in Figma and I revise once. Your developers get specs, states, assets and a video walkthrough.", "Sie kommentieren in Figma, ich überarbeite einmal. Ihre Entwickler bekommen Specs, Zustände, Assets und ein Video.") },
  ];
  return <Steps title={t("Three steps", "Drei Schritte")} tone={t("to screens that convert.", "zu Screens, die verkaufen.")} steps={steps} />;
}

type Step = { picture: StepPictureProps; time: string; title: string; text: string };

/** Three steps, one card each: a small animated picture, how long it takes, and what happens. */
export async function Steps({ title, tone, steps }: { title: string; tone: string; steps: Step[] }) {
  const t = await getT();
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head label={t("How It Works", "So funktioniert es")} title={title} tone={tone}>
          {t("The clock starts when your form is complete and the invoice is paid.", "Die Zeit läuft, sobald Ihr Formular vollständig und die Rechnung bezahlt ist.")}
        </Head>
        <ol className="grid gap-3.5 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={0.1 * i} className="r-card h-full bg-[#161616] p-3 inset-ring inset-ring-white/10 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center">
                <StepPicture {...s.picture} />
                <div className="px-4 pb-6 pt-7 md:px-6">
                  <p className="flex items-center gap-3 font-sans text-sm font-semibold">
                    <span aria-hidden className="grid size-8 place-items-center rounded-full bg-primary font-display text-ink">{i + 1}</span>
                    <span className="rounded-full px-3 py-1.5 text-white/85 inset-ring inset-ring-white/20">{s.time}</span>
                  </p>
                  <h3 className="t-h3 mt-5 text-balance">{s.title}</h3>
                  <p className="mt-3 text-pretty font-sans text-base leading-relaxed text-foreground/70">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Sheet>
  );
}
