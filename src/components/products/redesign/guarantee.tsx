import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { Sheet } from "./sheet";

/** The promise of /redesign. */
export async function Guarantee() {
  const t = await getT();
  const promises = [
    [t("Delivered on time, or you get every cent back.", "Pünktlich geliefert, oder Sie bekommen jeden Cent zurück."), t("If your screens aren’t delivered within the promised working days after your form is complete and the invoice is paid, you get a full refund.", "Wenn Ihre Screens nicht innerhalb der zugesagten Werktage nach vollständigem Formular und Zahlungseingang geliefert werden, erhalten Sie den vollen Betrag zurück.")],
    [t("One revision round is always included.", "Eine Korrekturrunde ist immer dabei."), t("Tell me what doesn’t feel right and I revise it before your developers start.", "Sagen Sie mir, was nicht passt, und ich überarbeite es, bevor Ihre Entwickler starten.")],
  ];
  return (
    <GuaranteeCard
      title={t("You take zero risk on timing.", "Sie tragen kein Zeitrisiko.")}
      tone={t("I take all of it.", "Das trage ich.")}
      name={t("The “on time or it’s free” guarantee", "Die Garantie: „Pünktlich oder gratis“")}
      seal={t("On time or it’s free · 100% money back · ", "Pünktlich oder gratis · 100 % Geld zurück · ")}
      promises={promises}
      cta={t("Choose Your Result", "Ergebnis wählen")}
    >
      {t("The whole process runs online. You spend about 10 minutes on a form and one review. I handle the rest.", "Alles läuft online. Sie brauchen etwa 10 Minuten für ein Formular und eine Feedback-Runde. Den Rest übernehme ich.")}
    </GuaranteeCard>
  );
}

type GuaranteeProps = { title: string; tone: string; name: string; seal: string; /** [promise, details] */ promises: string[][]; cta: string; children: React.ReactNode };

/** The one lime section of a service page: the promise on a black card and the main button. */
export async function GuaranteeCard({ title, tone, name, seal, promises, cta, children }: GuaranteeProps) {
  const t = await getT();
  return (
    <Sheet tone="lime" id="guarantee">
      <div className="container-site">
        <Reveal className="mx-auto mb-10 max-w-[1080px] text-center md:mb-16">
          <p className="t-label flex items-center justify-center gap-2.5 text-ink/75"><span aria-hidden className="size-2 rounded-full bg-ink" />{t("Guarantee", "Garantie")}</p>
          <h2 className="t-h2 mt-5 text-balance text-ink">{title} <span className="inline-block text-ink/55 lg:block">{tone}</span></h2>
        </Reveal>
        <Reveal>
          <div className="r-card grid items-center gap-8 bg-ink p-6 text-white md:grid-cols-[auto_1fr] md:gap-14 md:p-12 lg:p-14">
            <Seal text={seal} label={t("Refund", "zurück")} />
            <div>
              <h3 className="t-h3 text-balance">{name}</h3>
              <ul className="mt-6 grid gap-6 md:mt-8 lg:grid-cols-2">
                {promises.map(([title, text]) => (
                  <li key={title} className="border-t border-white/15 pt-5">
                    <p className="t-h4 text-balance">{title}</p>
                    <p className="mt-2 text-pretty font-sans text-base leading-relaxed text-white/70">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-10 flex flex-col items-center gap-6 text-center md:mt-14">
          <PillButton href="#calculator" tone="ink" size="lg">{cta}</PillButton>
          <p className="max-w-[560px] text-pretty font-sans text-base leading-relaxed text-ink/75">{children}</p>
        </Reveal>
      </div>
    </Sheet>
  );
}

function Seal({ text, label }: { text: string; label: string }) {
  return (
    <div aria-hidden className="relative mx-auto size-[170px] md:size-[210px]">
      <svg viewBox="0 0 150 150" className="absolute inset-0 size-full animate-[spin_40s_linear_infinite]">
        <path id="seal-path" d="M75,75 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" fill="none" />
        <text className="fill-white font-display text-[11.5px] font-semibold uppercase">
          <textPath href="#seal-path" textLength="386" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[20%] flex flex-col items-center justify-center rounded-full bg-white/8">
        <span className="t-h3 text-primary">100%</span>
        <span className="mt-1.5 font-display text-xs uppercase tracking-[0.16em] text-white">{label}</span>
      </div>
    </div>
  );
}
