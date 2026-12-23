import { Check, Star, X } from "lucide-react";
import { Link } from "@/components/site/lang";
import { CountUp } from "@/components/site/motion-bits";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Head, Sheet } from "./sheet";

/** Numbers and the EdTech case. Every figure comes from the site's own case studies (/mtb, /sag) or stats. */
export async function Proof() {
  const t = await getT();
  const stats = [
    { value: "30%", prefix: "+", text: t("conversion rate after redesigning a SaaS agency’s website", "Conversion-Rate nach dem Redesign einer SaaS-Agentur-Website") },
    { value: "132+", text: t("projects delivered", "abgeschlossene Projekte") },
    { value: "1M+", text: t("users reached by products I’ve designed", "Nutzer von Produkten, die ich gestaltet habe") },
    { value: "5.0", star: true, text: t("client rating", "Kundenbewertung") },
  ];
  const before = [
    t("Users left within the first few minutes", "Nutzer gingen nach wenigen Minuten"),
    t("Complex content was hard to read and follow", "Komplexe Inhalte waren schwer zu lesen"),
    t("Intrusive ads and popups hurt focus and trust", "Werbung und Popups störten Fokus und Vertrauen"),
    t("Navigation made content hard to find", "Inhalte waren schwer zu finden"),
  ];
  const after = [
    t("Readability-first layout with clear hierarchy", "Gut lesbares Layout mit klarer Hierarchie"),
    t("Popups removed, ads reduced, calm reading", "Popups entfernt, weniger Werbung, ruhiges Lesen"),
    t("Clear categories and simpler navigation", "Klare Kategorien und einfachere Navigation"),
    t("Ad-free ebooks as a new way to earn", "Werbefreie E-Books als neue Einnahmequelle"),
  ];
  const results = [
    ["−30%", t("bounce rate", "Absprungrate")],
    ["+15%", t("conversion rate", "Conversion-Rate")],
    ["90%", t("positive usability feedback", "positives Usability-Feedback")],
    ["1M+", t("platform users", "Nutzer der Plattform")],
  ];
  return (
    <Sheet tone="paper">
      <div className="container-site">
        <Head n="02" label={t("Proof", "Nachweis")} title={t("Real Redesigns.", "Echte Redesigns.")} tone={t("Measurable Results.", "Messbare Ergebnisse.")}>
          {t("I take SaaS products that work but don’t sell, and make them clear, trustworthy and easy to buy.", "Ich mache SaaS-Produkte, die funktionieren, aber nicht verkaufen, klar, vertrauenswürdig und einfach zu kaufen.")}
        </Head>
        <Reveal>
          <dl className="grid grid-cols-2 border-t border-foreground/15 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.text} className="flex flex-col-reverse justify-end pr-4 pt-8">
                <dt className="mt-4 max-w-[230px] font-sans text-base leading-relaxed text-foreground/70">{s.text}</dt>
                <dd className="t-h1 flex items-start whitespace-nowrap">
                  {s.prefix}<CountUp value={s.value} />
                  {s.star && <Star aria-hidden className="ml-2 mt-[0.12em] size-[0.4em] fill-current" strokeWidth={0} />}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-16 grid gap-3.5 md:mt-24 lg:grid-cols-[5fr_7fr]">
          <Reveal className="h-full">
            <article className="r-card flex h-full flex-col justify-between bg-ink p-7 text-white md:p-10">
              <div>
                <p className="t-label text-white/70">{t("Case Study", "Fallstudie")}</p>
                <h3 className="t-h3 mt-5 text-balance">{t("EdTech Platform With 1M+ Users", "EdTech-Plattform mit über 1 Mio. Nutzern")}</h3>
                <ul className="mt-6 flex flex-wrap gap-2 font-sans text-sm text-white/70">
                  {[t("Award-winning German EdTech", "Ausgezeichnete deutsche EdTech"), t("Web platform", "Web-Plattform"), t("UX/UI redesign", "UX/UI-Redesign")].map((x) => (
                    <li key={x} className="rounded-full px-3.5 py-1.5 inset-ring inset-ring-white/20">{x}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 border-t border-white/15 pt-6">
                <p className="t-h4 text-pretty text-white/85">{t("The content was never the problem. The presentation was.", "Der Inhalt war nie das Problem. Die Darstellung war es.")}</p>
                <Link href="/mtb" target="_blank" className="mt-4 inline-block py-1 font-sans font-semibold text-primary underline-offset-4 hover:underline">{t("Read the full case study", "Zur ganzen Fallstudie")} <span aria-hidden>→</span></Link>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="r-card grid h-full gap-10 border border-foreground/10 bg-card p-7 sm:grid-cols-2 sm:gap-7 md:p-10">
              {[{ title: t("Before", "Vorher"), items: before, good: false }, { title: t("After the Redesign", "Nach dem Redesign"), items: after, good: true }].map(({ title, items, good }) => (
                <div key={title}>
                  <h4 className={cn("t-label", !good && "text-foreground/70")}>{title}</h4>
                  <ul className="mt-6 grid gap-4 font-sans text-base leading-relaxed">
                    {items.map((x) => (
                      <li key={x} className={cn("flex gap-3.5", !good && "text-foreground/70")}>
                        {good
                          ? <span aria-hidden className="mt-1 grid size-[18px] shrink-0 place-items-center rounded-full bg-primary text-ink"><Check className="size-3" strokeWidth={3.5} /></span>
                          : <X aria-hidden className="mt-1 size-[18px] shrink-0 text-foreground/45" />}
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-3.5">
          <dl className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {results.map(([n, text], i) => (
              <div key={text} className={cn("r-card flex flex-col-reverse justify-end p-6 md:p-8", i === 0 ? "bg-primary text-ink" : "border border-foreground/10 bg-card")}>
                <dt className={cn("mt-3 font-sans text-base", i === 0 ? "text-ink/80" : "text-foreground/70")}>{text}</dt>
                <dd className="t-h2">{n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Sheet>
  );
}
