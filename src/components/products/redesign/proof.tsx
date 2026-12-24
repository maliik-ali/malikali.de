import { Star } from "lucide-react";
import { NumberTicker } from "@/components/site/number-ticker";
import { Reveal } from "@/components/site/reveal";
import { testimonials } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Head, Marquee, Sheet } from "./sheet";

const Stars = ({ label, className }: { label: string; className?: string }) => (
  <span role="img" aria-label={label} className={cn("flex gap-1 text-primary", className)}>
    {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="size-[18px] fill-current" strokeWidth={0} />)}
  </span>
);

/**
 * The numbers, then what clients say. Every figure comes from the site's own case studies or stats.
 * The reviews are real, from testimonials.json; the big one is two sentences of Andreas's, all others run below it.
 */
export async function Proof() {
  const t = await getT();
  const stats = [
    { value: "10+", text: t("Years designing SaaS and AI platforms", "Jahre Design für SaaS- und KI-Plattformen") },
    { value: "132+", text: t("Projects delivered", "Abgeschlossene Projekte") },
    { value: "1M+", text: t("Users reached by products I’ve designed", "Nutzer von Produkten, die ich gestaltet habe") },
    { value: "5.0", star: true, text: t("Client rating", "Kundenbewertung") },
  ];
  const reviews = testimonials(t);
  const lead = reviews.find((r) => r.name === "Andreas Schneider");
  const more = reviews.filter((r) => r !== lead);
  const rating = t("5 out of 5 stars", "5 von 5 Sternen");
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head label={t("Proof", "Nachweis")} title={t("Real Products.", "Echte Produkte.")} tone={t("Measurable Results.", "Messbare Ergebnisse.")} />
        <Reveal>
          <dl className="grid grid-cols-2 border-t border-foreground/15 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.text} className="flex flex-col-reverse justify-end pr-4 pt-8">
                <dt className="mt-4 max-w-[230px] font-sans text-base leading-relaxed text-foreground/70">{s.text}</dt>
                <dd className="t-h1 font-medium! flex items-start whitespace-nowrap">
                  <NumberTicker value={s.value} delay={0.12 * i} shadow />
                  {s.star && <Star aria-hidden className="ml-2 mt-[0.12em] size-[0.4em] fill-primary text-primary" strokeWidth={0} />}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <figure className="mx-auto mt-24 flex max-w-[940px] flex-col items-center text-center md:mt-36">
            <span aria-hidden className="h-[72px] font-display text-[150px] font-medium leading-none text-primary md:h-[96px] md:text-[200px]">“</span>
            <blockquote lang="en">
              <p className="t-h2 text-balance">I have no idea how someone can come up with so many good ideas in such a short amount of time.</p>
              <p className="t-lead mx-auto mt-6 max-w-[620px] text-pretty text-foreground/70">This was the second time I hired Malik and it wasn’t the last time.</p>
            </blockquote>
            <Stars label={rating} className="mt-7" />
            <figcaption className="mt-4 font-sans text-foreground/70"><span className="font-semibold text-foreground">{lead?.name}</span>, {lead?.role}</figcaption>
          </figure>
        </Reveal>
      </div>

      <ul className="sr-only">{more.map((r) => <li key={r.name} lang="en">{r.quote} {r.name}, {r.role}</li>)}</ul>
      <Reveal className="mt-14 md:mt-20">
        <Marquee seconds={140}>
          {more.map((r) => (
            <figure key={r.name} className="r-card mr-3.5 flex w-[min(440px,82vw)] shrink-0 flex-col bg-[#161616] p-7 inset-ring inset-ring-white/10 md:p-9">
              <Stars label={rating} />
              <blockquote lang="en" className="mt-5 text-pretty font-sans text-base leading-relaxed text-foreground/85">“{r.quote}”</blockquote>
              <figcaption className="mt-auto pt-7 font-sans text-foreground/70"><span className="font-semibold text-foreground">{r.name}</span>, {r.role.replace("🚀 ", "")}</figcaption>
            </figure>
          ))}
        </Marquee>
      </Reveal>
    </Sheet>
  );
}
