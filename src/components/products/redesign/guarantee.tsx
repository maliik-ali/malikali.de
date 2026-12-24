import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { Sheet } from "./sheet";

/** The one lime section, between two black ones: the promise and the main button. */
export async function Guarantee() {
  const t = await getT();
  const promises = [
    [t("Delivered on time, or you get every cent back.", "Pünktlich geliefert, oder Sie bekommen jeden Cent zurück."), t("If your screens aren’t delivered within the promised working days after your intake form is complete, you get a full refund.", "Wenn Ihre Screens nicht innerhalb der zugesagten Werktage nach vollständigem Formular geliefert werden, erhalten Sie den vollen Betrag zurück.")],
    [t("One revision round is always included.", "Eine Korrekturrunde ist immer dabei."), t("Tell me what doesn’t feel right and I revise it before your developers start.", "Sagen Sie mir, was nicht passt, und ich überarbeite es, bevor Ihre Entwickler starten.")],
  ];
  return (
    <Sheet tone="lime" id="guarantee">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
        <Reveal>
          <p className="t-label flex items-center gap-2.5 text-ink/75"><span aria-hidden className="size-2 rounded-full bg-ink" />{t("Guarantee", "Garantie")}</p>
          <h2 className="t-h2 mt-5 text-balance text-ink">{t("Your screens on time,", "Ihre Screens pünktlich,")} <span className="inline-block text-ink/55">{t("or they’re free.", "oder gratis.")}</span></h2>
          <p className="t-lead mt-6 max-w-[520px] text-pretty text-ink/75">{t("The whole process runs online. You spend about 10 minutes on a form and one review. I handle the rest.", "Alles läuft online. Sie brauchen etwa 10 Minuten für ein Formular und eine Feedback-Runde. Den Rest übernehme ich.")}</p>
          <PillButton href="#calculator" tone="ink" size="lg" className="mt-9">{t("Choose Your Result", "Ergebnis wählen")}</PillButton>
        </Reveal>
        <Reveal delay={0.1}>
          <Seal text={t("On time or it’s free · 100% money back · ", "Pünktlich oder gratis · 100 % Geld zurück · ")} label={t("Refund", "zurück")} />
          <ul className="mt-10 border-b border-ink/20">
            {promises.map(([title, text]) => (
              <li key={title} className="border-t border-ink/20 py-6">
                <p className="t-h4 text-balance text-ink">{title}</p>
                <p className="mt-2 text-pretty font-sans text-base leading-relaxed text-ink/75">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Sheet>
  );
}

function Seal({ text, label }: { text: string; label: string }) {
  return (
    <div aria-hidden className="relative size-[170px] md:size-[210px]">
      <svg viewBox="0 0 150 150" className="absolute inset-0 size-full animate-[spin_40s_linear_infinite]">
        <path id="seal-path" d="M75,75 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" fill="none" />
        <text className="fill-ink font-display text-[11.5px] font-semibold uppercase">
          <textPath href="#seal-path" textLength="386" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[20%] flex flex-col items-center justify-center rounded-full bg-ink">
        <span className="t-h3 text-primary">100%</span>
        <span className="mt-1.5 font-display text-xs uppercase tracking-[0.16em] text-white">{label}</span>
      </div>
    </div>
  );
}
