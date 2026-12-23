"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Link, useT } from "@/components/site/lang";
import { NumberTicker } from "@/components/site/number-ticker";
import { Reveal } from "@/components/site/reveal";
import { cn, framer } from "@/lib/utils";
import { BeforeAfterSlider } from "./before-after-slider";
import { Mark } from "./mark";
import { Head, Sheet } from "./sheet";

type Tr = ReturnType<typeof useT>;

/**
 * Three projects. Facts and figures come from the case study pages (/mtb, /b2b, /aip); change both together.
 * Only the EdTech platform was a redesign. The other two were built from scratch, so they have no
 * "before" and no slider, only the real screen.
 */
const projects = (t: Tr) => {
  const redesign = [t("Before", "Vorher"), t("After the Redesign", "Nach dem Redesign")];
  const fromScratch = [t("The Problem", "Das Problem"), t("What I Designed", "Was ich gestaltet habe")];
  return [
    {
      lists: redesign,
      slug: "mtb",
      tab: t("EdTech Platform", "EdTech-Plattform"),
      client: t("EdTech Platform · 1M+ Users", "EdTech-Plattform · über 1 Mio. Nutzer"),
      title: t("From Cluttered Pages to Focused Learning", "Von überladenen Seiten zu fokussiertem Lernen"),
      insight: t("The content was never the problem. The presentation was.", "Der Inhalt war nie das Problem. Die Darstellung war es."),
      before: {
        image: "/images/mathebibel-before.webp",
        alt: t("Old home screen of the EdTech platform: long lists of text links under four topics", "Alte Startseite der EdTech-Plattform: lange Listen mit Textlinks unter vier Themen"),
      },
      image: "/images/mathebibel-after.webp",
      alt: t("Redesigned home screen of the EdTech platform: clear headline, two buttons and four topic cards", "Neu gestaltete Startseite der EdTech-Plattform: klare Überschrift, zwei Buttons und vier Themenkarten"),
      bad: [
        t("Users left within the first few minutes", "Nutzer gingen nach wenigen Minuten"),
        t("Complex content was hard to read", "Komplexe Inhalte waren schwer zu lesen"),
        t("Ads and popups hurt focus and trust", "Werbung und Popups störten Fokus und Vertrauen"),
        t("Navigation made content hard to find", "Inhalte waren schwer zu finden"),
      ],
      good: [
        t("Readability-first layout with clear hierarchy", "Gut lesbares Layout mit klarer Hierarchie"),
        t("Clear categories and simpler navigation", "Klare Kategorien und einfachere Navigation"),
        t("Popups removed, ads reduced, calm reading", "Popups entfernt, weniger Werbung, ruhiges Lesen"),
        t("Ad-free ebooks as a new way to earn", "Werbefreie E-Books als neue Einnahmequelle"),
      ],
      results: [
        ["+15%", t("Conversion rate", "Conversion-Rate")],
        ["−30%", t("Bounce rate", "Absprungrate")],
        ["90%", t("Positive usability feedback", "Positives Usability-Feedback")],
      ],
    },
    {
      lists: fromScratch,
      slug: "b2b",
      tab: t("SaaS Platform", "SaaS-Plattform"),
      client: t("SaaS Platform · From Scratch", "SaaS-Plattform · von Grund auf"),
      title: t("From Open Bidding to Guided Projects", "Von offenen Geboten zu geführten Projekten"),
      insight: t("Homeowners needed guidance first, not more offers.", "Hausbesitzer brauchten zuerst Führung, nicht mehr Angebote."),
      image: framer("HbPqhrRP4TNDNVfXcEwwItfpJrc.png"),
      alt: t("Screens of the home renovation platform: a clear project list and a structured view of one offer", "Screens der Renovierungsplattform: eine klare Projektliste und die strukturierte Ansicht eines Angebots"),
      bad: [
        t("Vague project requirements", "Unklare Projektanforderungen"),
        t("Price expectations that didn’t match", "Preisvorstellungen, die nicht zusammenpassten"),
        t("Chaotic messages between both sides", "Chaotische Nachrichten zwischen beiden Seiten"),
        t("Poor matches and low trust", "Schlechte Treffer und wenig Vertrauen"),
      ],
      good: [
        t("Guided steps from sign-up to first project", "Geführte Schritte bis zum ersten Projekt"),
        t("Controlled bidding without spam", "Kontrollierte Angebote ohne Spam"),
        t("Fair lead distribution for providers", "Faire Verteilung der Anfragen"),
        t("One design system across 100+ screens", "Ein Design-System für über 100 Screens"),
      ],
      results: [
        ["+62%", t("Conversion rate", "Conversion-Rate")],
        ["85%", t("Service providers satisfied", "Zufriedene Dienstleister")],
        ["100+", t("Screens in one system", "Screens in einem System")],
      ],
    },
    {
      lists: fromScratch,
      slug: "aip",
      tab: t("AI Platform", "KI-Plattform"),
      client: t("AI Platform · From Scratch", "KI-Plattform · von Grund auf"),
      title: t("From Scattered Study Tools to One Clear Path", "Von vielen Lern-Tools zu einem klaren Weg"),
      insight: t("Students didn’t need more features. They needed structure.", "Schüler brauchten nicht mehr Funktionen, sondern Struktur."),
      image: framer("g9c2gtOieqPd5XEghHVNsLPTaog.png"),
      alt: t("Phone screens of the AI learning app: home with study tools, an explained answer and a referral screen", "Handy-Screens der KI-Lern-App: Startseite mit Lern-Tools, eine erklärte Antwort und ein Empfehlungs-Screen"),
      bad: [
        t("Notes, flashcards and tutors in separate tools", "Notizen, Karteikarten und Nachhilfe in getrennten Tools"),
        t("Too many options made users drop off", "Zu viele Optionen ließen Nutzer abspringen"),
        t("Learning took too much time", "Lernen kostete zu viel Zeit"),
        t("Hard to stay consistent", "Schwer, dranzubleiben"),
      ],
      good: [
        t("Onboarding into a personal learning path", "Onboarding in einen persönlichen Lernweg"),
        t("Simple flows for flashcards and test prep", "Einfache Abläufe für Karteikarten und Prüfungen"),
        t("Free trial and plan choice in the product", "Testphase und Tarifauswahl direkt im Produkt"),
        t("One design system for web and mobile", "Ein Design-System für Web und Mobile"),
      ],
      results: [
        ["5K+", t("Users within 90 days of launch", "Nutzer in den ersten 90 Tagen")],
        ["1M+", t("App downloads", "App-Downloads")],
        ["85%", t("Students satisfied", "Zufriedene Schüler")],
      ],
    },
  ];
};

export function Projects() {
  const t = useT();
  const all = projects(t);
  const [open, setOpen] = useState(0);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (open + step + all.length) % all.length;
    setOpen(next);
    document.getElementById(`project-tab-${all[next].slug}`)?.focus();
  };

  return (
    <Sheet tone="grey" id="projects">
      <div className="container-site">
        <Head label={t("Before & After", "Vorher & nachher")} title={t("Same Product.", "Gleiches Produkt.")} tone={t("A Completely Different First Impression.", "Ein ganz anderer erster Eindruck.")}>
          {t("See how I helped good products finally look as good as they are.", "Sehen Sie, wie gute Produkte endlich so gut aussehen, wie sie sind.")}
        </Head>
        <Reveal>
          <div role="tablist" aria-label={t("Projects", "Projekte")} onKeyDown={onKey} className="mx-auto flex max-w-[640px] rounded-full border border-foreground/10 bg-card p-1">
            {all.map((p, i) => (
              <button
                key={p.slug}
                id={`project-tab-${p.slug}`}
                type="button"
                role="tab"
                aria-selected={open === i}
                aria-controls={`project-panel-${p.slug}`}
                tabIndex={open === i ? 0 : -1}
                onClick={() => setOpen(i)}
                className={cn("relative min-h-12 flex-1 cursor-pointer rounded-full px-2 py-2 font-display text-sm font-semibold leading-tight transition-colors sm:text-base", open === i ? "text-white" : "text-foreground/70 hover:text-foreground")}
              >
                {open === i && <motion.span layoutId="project-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                <span className="relative">{p.tab}</span>
              </button>
            ))}
          </div>

          {/* All panels share one grid cell, so switching never changes the height */}
          <div className="mt-6 grid md:mt-10">
            {all.map((p, i) => (
              <div
                key={p.slug}
                id={`project-panel-${p.slug}`}
                role="tabpanel"
                aria-labelledby={`project-tab-${p.slug}`}
                inert={open !== i}
                className={cn("col-start-1 row-start-1 grid min-w-0 content-start gap-3.5 transition-[opacity,translate] duration-500 lg:grid-cols-[7fr_5fr]", open === i ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0")}
              >
                {p.before ? (
                  <BeforeAfterSlider before={p.before.image} beforeAlt={p.before.alt} after={p.image} afterAlt={p.alt} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={p.alt} width={1600} height={900} loading="lazy" className="r-card aspect-video w-full object-cover object-top" />
                )}
                <article className="r-card flex flex-col bg-ink p-7 text-white md:p-10">
                  <p className="t-label flex flex-wrap gap-x-4 gap-y-1 text-white/60"><span className="text-primary">0{i + 1} / 0{all.length}</span>{p.client}</p>
                  <h3 className="t-h3 mb-10 mt-5 text-balance">{p.title}</h3>
                  <div className="mt-auto border-t border-white/15 pt-6">
                    <p className="t-h4 text-pretty text-white/85">{p.insight}</p>
                    <Link href={`/${p.slug}`} target="_blank" className="mt-4 inline-block py-1 font-sans font-semibold text-primary underline-offset-4 hover:underline">{t("Read the full case study", "Zur ganzen Fallstudie")} <span aria-hidden>→</span></Link>
                  </div>
                </article>
                <div className="r-card grid gap-9 bg-card p-7 sm:grid-cols-2 sm:gap-7 md:p-10">
                  <List title={p.lists[0]} items={p.bad} />
                  <List title={p.lists[1]} items={p.good} good />
                </div>
                <dl className="grid grid-cols-2 gap-3.5">
                  {p.results.map(([n, text], k) => (
                    <div key={text} className={cn("r-card flex flex-col-reverse justify-end p-6 md:p-7", k === 0 ? "col-span-2 bg-primary text-ink" : "bg-card")}>
                      <dt className={cn("mt-2 font-sans text-base", k === 0 ? "text-ink/80" : "text-foreground/70")}>{text}</dt>
                      <dd className={cn("font-medium!", k === 0 ? "t-h1" : "t-h2")}><NumberTicker value={n} active={open === i} delay={0.12 * k} /></dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}

function List({ title, items, good }: { title: string; items: string[]; good?: boolean }) {
  return (
    <div>
      <h4 className={cn("t-label", !good && "text-foreground/70")}>{title}</h4>
      <ul className="mt-6 grid gap-4 font-sans text-base leading-relaxed">
        {items.map((x) => (
          <li key={x} className={cn("flex gap-3.5", !good && "text-foreground/70")}>
            <Mark good={good} />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}
