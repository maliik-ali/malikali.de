"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { Link, useT } from "@/components/site/lang";
import { NumberTicker } from "@/components/site/number-ticker";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";
import { BeforeAfterSlider, OldAgencyPage, OldBiddingPage, OldLearningPage } from "./before-after-slider";
import { Head, Sheet } from "./sheet";

type Tr = ReturnType<typeof useT>;

/** Three projects as before/after. Facts and figures come from the case study pages (/b2b, /sag, /mtb); change both together. */
const projects = (t: Tr) => [
  {
    slug: "mtb",
    tab: t("EdTech Platform", "EdTech-Plattform"),
    client: t("EdTech Platform · 1M+ Users", "EdTech-Plattform · über 1 Mio. Nutzer"),
    title: t("From Cluttered Pages to Focused Learning", "Von überladenen Seiten zu fokussiertem Lernen"),
    insight: t("The content was never the problem. The presentation was.", "Der Inhalt war nie das Problem. Die Darstellung war es."),
    sketch: <OldLearningPage />,
    image: "p6u39FZ2xCRqPa71L2UsjzDprU.png",
    alt: t("Redesigned home screen of the EdTech platform: clear headline, two buttons and four topic cards", "Neu gestaltete Startseite der EdTech-Plattform: klare Überschrift, zwei Buttons und vier Themenkarten"),
    before: [
      t("Users left within the first few minutes", "Nutzer gingen nach wenigen Minuten"),
      t("Complex content was hard to read", "Komplexe Inhalte waren schwer zu lesen"),
      t("Ads and popups hurt focus and trust", "Werbung und Popups störten Fokus und Vertrauen"),
      t("Navigation made content hard to find", "Inhalte waren schwer zu finden"),
    ],
    after: [
      t("Readability-first layout with clear hierarchy", "Gut lesbares Layout mit klarer Hierarchie"),
      t("Clear categories and simpler navigation", "Klare Kategorien und einfachere Navigation"),
      t("Popups removed, ads reduced, calm reading", "Popups entfernt, weniger Werbung, ruhiges Lesen"),
      t("Ad-free ebooks as a new way to earn", "Werbefreie E-Books als neue Einnahmequelle"),
    ],
    results: [
      ["+15%", t("conversion rate", "Conversion-Rate")],
      ["−30%", t("bounce rate", "Absprungrate")],
      ["90%", t("positive usability feedback", "positives Usability-Feedback")],
    ],
  },
  {
    slug: "sag",
    tab: t("SaaS Agency", "SaaS-Agentur"),
    client: t("SaaS Design Agency · Website", "SaaS-Designagentur · Website"),
    title: t("From Pretty Pages to More Inquiries", "Von schönen Seiten zu mehr Anfragen"),
    insight: t("The site looked good. Visitors just didn’t know what to do next.", "Die Seite sah gut aus. Besucher wussten nur nicht, was sie tun sollten."),
    sketch: <OldAgencyPage />,
    image: "1CjzmLVcFkv3x4SWN4YOOorkHJM.png",
    alt: t("Redesigned agency website: one clear headline, two buttons and client logos", "Neu gestaltete Agentur-Website: eine klare Überschrift, zwei Buttons und Kundenlogos"),
    before: [
      t("Steady traffic, but few inquiries", "Stabile Besucherzahlen, aber wenige Anfragen"),
      t("Unclear navigation between services and portfolio", "Unklare Navigation zwischen Leistungen und Portfolio"),
      t("Weak or missing call-to-actions", "Schwache oder fehlende Call-to-Actions"),
      t("Inconsistent branding weakened trust", "Uneinheitliches Branding schwächte das Vertrauen"),
    ],
    after: [
      t("Clear path from landing to trust to action", "Klarer Weg vom Einstieg über Vertrauen zur Anfrage"),
      t("Services and work are easy to explore", "Leistungen und Projekte leicht zu finden"),
      t("Clear buttons where visitors decide", "Klare Buttons dort, wo Besucher entscheiden"),
      t("One consistent, trustworthy brand", "Ein einheitlicher, vertrauenswürdiger Auftritt"),
    ],
    results: [
      ["+30%", t("conversion rate", "Conversion-Rate")],
      ["95%", t("client satisfaction", "Kundenzufriedenheit")],
      ["100%", t("responsive design", "Responsive Design")],
    ],
  },
  {
    slug: "b2b",
    tab: t("B2B Platform", "B2B-Plattform"),
    client: t("B2B Platform · Home Renovation", "B2B-Plattform · Hausrenovierung"),
    title: t("From Open Bidding to Guided Projects", "Von offenen Geboten zu geführten Projekten"),
    insight: t("Homeowners needed guidance first, not more offers.", "Hausbesitzer brauchten zuerst Führung, nicht mehr Angebote."),
    sketch: <OldBiddingPage />,
    image: "HbPqhrRP4TNDNVfXcEwwItfpJrc.png",
    alt: t("Home Gig screens: a clear project list and a structured view of one offer", "Home-Gig-Screens: eine klare Projektliste und die strukturierte Ansicht eines Angebots"),
    before: [
      t("Vague project requirements", "Unklare Projektanforderungen"),
      t("Price expectations that didn’t match", "Preisvorstellungen, die nicht zusammenpassten"),
      t("Chaotic messages between both sides", "Chaotische Nachrichten zwischen beiden Seiten"),
      t("Poor matches and low trust", "Schlechte Treffer und wenig Vertrauen"),
    ],
    after: [
      t("Guided project creation, step by step", "Geführte Projekterstellung, Schritt für Schritt"),
      t("Controlled bidding without spam", "Kontrollierte Angebote ohne Spam"),
      t("Fair lead distribution for providers", "Faire Verteilung der Anfragen"),
      t("One design system across 100+ screens", "Ein Design-System für über 100 Screens"),
    ],
    results: [
      ["+62%", t("conversion rate", "Conversion-Rate")],
      ["85%", t("service providers satisfied", "zufriedene Dienstleister")],
      ["100+", t("screens in one system", "Screens in einem System")],
    ],
  },
];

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
          {t("Pick a project and drag the slider to see what the redesign changed.", "Wählen Sie ein Projekt und ziehen Sie den Regler, um zu sehen, was das Redesign verändert hat.")}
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
                <BeforeAfterSlider before={p.sketch} after={p.image} alt={p.alt} />
                <article className="r-card flex flex-col bg-ink p-7 text-white md:p-10">
                  <p className="t-label flex flex-wrap gap-x-4 gap-y-1 text-white/60"><span className="text-primary">0{i + 1} / 0{all.length}</span>{p.client}</p>
                  <h3 className="t-h3 mb-10 mt-5 text-balance">{p.title}</h3>
                  <div className="mt-auto border-t border-white/15 pt-6">
                    <p className="t-h4 text-pretty text-white/85">{p.insight}</p>
                    <Link href={`/${p.slug}`} target="_blank" className="mt-4 inline-block py-1 font-sans font-semibold text-primary underline-offset-4 hover:underline">{t("Read the full case study", "Zur ganzen Fallstudie")} <span aria-hidden>→</span></Link>
                  </div>
                </article>
                <div className="r-card grid gap-9 bg-card p-7 sm:grid-cols-2 sm:gap-7 md:p-10">
                  <List title={t("Before", "Vorher")} items={p.before} />
                  <List title={t("After the Redesign", "Nach dem Redesign")} items={p.after} good />
                </div>
                <dl className="grid grid-cols-2 gap-3.5">
                  {p.results.map(([n, text], k) => (
                    <div key={text} className={cn("r-card flex flex-col-reverse justify-end p-6 md:p-7", k === 0 ? "col-span-2 bg-primary text-ink" : "bg-card")}>
                      <dt className={cn("mt-2 font-sans text-base", k === 0 ? "text-ink/80" : "text-foreground/70")}>{text}</dt>
                      <dd className={k === 0 ? "t-h1" : "t-h2"}><NumberTicker value={n} active={open === i} delay={0.12 * k} /></dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center font-sans text-sm text-foreground/65">{t("The old versions are simple sketches. The new ones are the real designs.", "Die alten Versionen sind einfache Skizzen. Die neuen sind die echten Designs.")}</p>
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
            {good
              ? <span aria-hidden className="mt-1 grid size-[18px] shrink-0 place-items-center rounded-full bg-primary text-ink"><Check className="size-3" strokeWidth={3.5} /></span>
              : <X aria-hidden className="mt-1 size-[18px] shrink-0 text-foreground/45" />}
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}
