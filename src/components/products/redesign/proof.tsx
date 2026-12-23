import { Star } from "lucide-react";
import { NumberTicker } from "@/components/site/number-ticker";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { Head, Sheet } from "./sheet";

/** Numbers only; the projects behind them follow in <Projects>. Every figure comes from the site's own case studies or stats. */
export async function Proof() {
  const t = await getT();
  const stats = [
    { value: "+30%", text: t("conversion rate after redesigning a SaaS agency’s website", "Conversion-Rate nach dem Redesign einer SaaS-Agentur-Website") },
    { value: "132+", text: t("projects delivered", "abgeschlossene Projekte") },
    { value: "1M+", text: t("users reached by products I’ve designed", "Nutzer von Produkten, die ich gestaltet habe") },
    { value: "5.0", star: true, text: t("client rating", "Kundenbewertung") },
  ];
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head label={t("Proof", "Nachweis")} title={t("Real Redesigns.", "Echte Redesigns.")} tone={t("Measurable Results.", "Messbare Ergebnisse.")}>
          {t("I take SaaS products that work but don’t sell, and make them clear, trustworthy and easy to buy.", "Ich mache SaaS-Produkte, die funktionieren, aber nicht verkaufen, klar, vertrauenswürdig und einfach zu kaufen.")}
        </Head>
        <Reveal>
          <dl className="grid grid-cols-2 border-t border-foreground/15 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.text} className="flex flex-col-reverse justify-end pr-4 pt-8">
                <dt className="mt-4 max-w-[230px] font-sans text-base leading-relaxed text-foreground/70">{s.text}</dt>
                <dd className="t-h1 flex items-start whitespace-nowrap">
                  <NumberTicker value={s.value} delay={0.12 * i} />
                  {s.star && <Star aria-hidden className="ml-2 mt-[0.12em] size-[0.4em] fill-primary text-primary" strokeWidth={0} />}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Sheet>
  );
}
