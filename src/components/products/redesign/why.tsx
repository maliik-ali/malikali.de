import { FileText, KeyRound, ShieldCheck, Star, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { testimonials } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Head, Sheet } from "./sheet";

export async function WhyMe() {
  const t = await getT();
  const reasons = [
    { icon: TrendingUp, title: t("Built on data, not taste", "Daten statt Geschmack"), text: t("Every change is tied to a real user problem, with a note that explains it.", "Jede Änderung löst ein echtes Nutzerproblem, mit einer Notiz dazu.") },
    { icon: ShieldCheck, title: t("On time or money back", "Pünktlich oder Geld zurück"), text: t("If your screens are late, you get a full refund.", "Kommen Ihre Screens zu spät, erhalten Sie alles zurück.") },
    { icon: KeyRound, title: t("You own everything", "Alles gehört Ihnen"), text: t("All Figma files and assets are yours, with no subscription.", "Alle Figma-Dateien und Assets gehören Ihnen, ohne Abo.") },
    { icon: FileText, title: t("Fixed price in writing", "Schriftlicher Festpreis"), text: t("You know the full cost before we start. No hourly surprises.", "Sie kennen die Gesamtkosten vor dem Start. Keine Stundenabrechnung.") },
  ];
  const creds = [
    [t("Top", "Top"), "3%", t("Toptal design talent", "Designtalente bei Toptal")],
    ["Top Rated", "Plus", "Upwork"],
    ["MSc", "UX", t("Ingolstadt, Germany", "Ingolstadt")],
    ["10+", t("years", "Jahre"), t("Designing SaaS products", "SaaS-Produktdesign")],
  ];
  return (
    <Sheet tone="paper">
      <div className="container-site">
        <Head n="09" label={t("Why work with me", "Warum mit mir")} title={t("Senior expertise.", "Senior-Erfahrung.")} tone={t("Low risk.", "Wenig Risiko.")} />
        <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={0.06 * i} className="h-full">
                <div className="r-card flex h-full flex-col border border-foreground/10 bg-card p-7 sm:min-h-[270px]">
                  <Icon aria-hidden className="mb-auto size-7" strokeWidth={1.7} />
                  <h3 className="mt-10 text-balance font-display text-xl font-medium leading-tight tracking-[-0.02em]">{title}</h3>
                  <p className="mt-2.5 text-pretty font-sans text-base leading-relaxed text-foreground/70">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-3.5">
          <dl className="r-card grid grid-cols-2 gap-px overflow-hidden bg-[#2b2b2b] text-white lg:grid-cols-4">
            {creds.map(([a, b, text]) => (
              <div key={text} className="flex flex-col-reverse justify-end bg-ink p-6 md:p-8">
                <dt className="mt-2.5 font-sans text-sm text-white/70 md:text-base">{text}</dt>
                <dd className="font-display text-[clamp(24px,2.7vw,38px)] leading-tight tracking-[-0.035em]">{a} <span className="text-primary">{b}</span></dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Sheet>
  );
}

const Stars = ({ label, className }: { label: string; className?: string }) => (
  <span role="img" aria-label={label} className={cn("flex gap-1 text-primary", className)}>
    {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="size-[18px] fill-current" strokeWidth={0} />)}
  </span>
);

/** One big quote and two full reviews. Texts are real reviews from testimonials.json; the big one is two sentences of Andreas's. */
export async function Feedback() {
  const t = await getT();
  const reviews = testimonials(t);
  const lead = reviews.find((r) => r.name === "Andreas Schneider");
  const more = reviews.filter((r) => ["Andrew Bennet", "Ismail Metaich"].includes(r.name));
  const stars = t("5 out of 5 stars", "5 von 5 Sternen");
  return (
    <div className="container-site">
      <Reveal>
        <h2 className="flex items-center justify-center gap-2.5 font-display text-xs font-medium uppercase tracking-[0.2em] text-foreground/70">
          <span aria-hidden className="size-1.5 rounded-full bg-current" /><span aria-hidden className="font-bold text-accent">10</span>{t("Client feedback", "Kundenstimmen")}
        </h2>
        <figure className="mx-auto mt-8 flex max-w-[940px] flex-col items-center text-center">
          <span aria-hidden className="h-[72px] font-display text-[150px] font-medium leading-none text-primary md:h-[96px] md:text-[200px]">“</span>
          <blockquote lang="en">
            <p className="text-balance font-display text-[clamp(32px,4.8vw,66px)] leading-[1.08] tracking-[-0.04em]">He is definitely my favorite UX/UI designer on Upwork.</p>
            <p className="mx-auto mt-6 max-w-[620px] text-pretty font-sans text-lg leading-relaxed text-foreground/70">I have no idea how someone can come up with so many good ideas in such a short amount of time.</p>
          </blockquote>
          <Stars label={stars} className="mt-7" />
          <figcaption className="mt-4 font-sans text-foreground/70"><span className="font-semibold text-foreground">{lead?.name}</span>, {lead?.role}</figcaption>
        </figure>
      </Reveal>
      <div className="mt-16 grid gap-3.5 md:mt-24 md:grid-cols-2">
        {more.map((r, i) => (
          <Reveal key={r.name} delay={0.08 * i} className="h-full">
            <figure className="r-card flex h-full flex-col bg-[#161616] p-7 inset-ring inset-ring-white/10 md:p-9">
              <Stars label={stars} />
              <blockquote lang="en" className="mt-5 text-pretty font-sans text-base leading-relaxed text-foreground/85 md:text-[17px]">“{r.quote}”</blockquote>
              <figcaption className="mt-auto pt-7 font-sans text-foreground/70"><span className="font-semibold text-foreground">{r.name}</span>, {r.role}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
