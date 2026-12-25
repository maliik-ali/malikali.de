"use client";

import { useRef } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { Mark } from "@/components/products/redesign/mark";
import { Head, Sheet } from "@/components/products/redesign/sheet";
import { Link, useT } from "@/components/site/lang";
import { NumberTicker } from "@/components/site/number-ticker";
import { Reveal } from "@/components/site/reveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** An invented settings screen before and after a design system, then a real project with one system. Facts as on /b2b. */
export function SameScreen() {
  const t = useT();
  const lists = [
    { title: t("Without a system", "Ohne System"), items: [t("Three button styles on one screen", "Drei Button-Stile auf einem Screen"), t("Fields that look and behave differently", "Felder, die unterschiedlich aussehen und reagieren"), t("Developers rebuild the same parts", "Entwickler bauen dieselben Teile neu"), t("Every new screen starts from zero", "Jeder neue Screen beginnt bei null")] },
    { title: t("With your system", "Mit Ihrem System"), good: true, items: [t("One button with clear variants", "Ein Button mit klaren Varianten"), t("One field for every form", "Ein Feld für jedes Formular"), t("Developers use finished parts", "Entwickler nutzen fertige Teile"), t("New screens are put together, not reinvented", "Neue Screens werden zusammengesetzt, nicht neu erfunden")] },
  ];
  return (
    <Sheet tone="grey" id="example">
      <div className="container-site">
        <Head label={t("Before & after", "Vorher & nachher")} title={t("Same screen.", "Gleicher Screen.")} tone={t("One shared system.", "Ein gemeinsames System.")}>
          {t("Drag the slider. Nothing new was added, the parts just match now.", "Ziehen Sie den Regler. Es kam nichts Neues dazu, die Teile passen jetzt nur zusammen.")}
        </Head>
        <Reveal className="grid gap-3.5 lg:grid-cols-[7fr_5fr]">
          <Slider />
          <article className="r-card flex flex-col bg-ink p-7 text-white md:p-10">
            <p className="t-label text-white/60">{t("SaaS platform · From scratch", "SaaS-Plattform · von Grund auf")}</p>
            <h3 className="t-h3 mb-10 mt-5 text-balance">{t("A home renovation platform, built on one design system", "Eine Renovierungs\u00adplattform auf Basis eines Design-Systems")}</h3>
            <div className="mt-auto border-t border-white/15 pt-6">
              <p className="t-h4 text-pretty text-white/85">{t("Homeowners and service providers use different parts of the product. Both feel like one.", "Hausbesitzer und Dienstleister nutzen verschiedene Bereiche des Produkts. Beide wirken wie aus einem Guss.")}</p>
              <Link href="/b2b" target="_blank" className="mt-4 inline-block py-1 font-sans font-semibold text-primary underline-offset-4 hover:underline">{t("Read the full case study", "Zur ganzen Fallstudie")} <span aria-hidden>→</span></Link>
            </div>
          </article>
          <div className="r-card grid gap-9 bg-card p-7 sm:grid-cols-2 sm:gap-7 md:p-10">
            {lists.map(({ title, good, items }) => (
              <div key={title}>
                <h3 className={cn("t-label", !good && "text-foreground/70")}>{title}</h3>
                <ul className="mt-6 grid gap-4 font-sans text-base leading-relaxed">
                  {items.map((x) => <li key={x} className={cn("flex gap-3.5", !good && "text-foreground/70")}><Mark good={good} />{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <dl className="r-card flex flex-col-reverse justify-center bg-primary p-7 text-ink md:p-10">
            <dt className="mt-2 font-sans text-base text-ink/80">{t("Screens in one system on this project", "Screens in einem System bei diesem Projekt")}</dt>
            <dd className="t-h1 font-medium!"><NumberTicker value="100+" /></dd>
          </dl>
        </Reveal>
      </div>
    </Sheet>
  );
}

function Slider() {
  const t = useT();
  const stage = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  useGSAP(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    // Shows once that it moves, then rests in the middle
    const line = gsap.timeline({ paused: true });
    line.fromTo(stage.current, { "--pos": "88%" }, { "--pos": "14%", duration: 1.6, ease: "power2.inOut" }, 0.5).to(stage.current, { "--pos": "50%", duration: 1.2, ease: "power2.inOut" }, ">0.6");
    tl.current = line;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      line.play();
    }, { threshold: 0.5 });
    io.observe(stage.current!);
    return () => io.disconnect();
  }, { scope: stage });
  const drag = (value: string) => {
    tl.current?.progress(1);
    stage.current!.style.setProperty("--pos", `${value}%`);
  };
  const chip = "pointer-events-none absolute top-4 rounded-full px-3 py-1.5 font-sans text-xs font-semibold md:top-5 md:px-4 md:py-2";
  return (
    <div ref={stage} style={{ "--pos": "50%" } as React.CSSProperties} className="r-card relative min-h-[470px] select-none overflow-hidden bg-[#e9ece7] text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-foreground">
      <Old />
      <New />
      <span className={cn(chip, "left-4 bg-ink text-white md:left-5")}>{t("Before", "Vorher")}</span>
      <span className={cn(chip, "right-4 bg-primary text-ink md:right-5")}>{t("After", "Nachher")}</span>
      <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white px-3 py-1.5 font-sans text-xs font-semibold text-ink/70 md:bottom-5 md:left-5">{t("Example", "Beispiel")}</span>
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-ink" style={{ left: "var(--pos)" }}>
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-ink text-primary shadow-[0_10px_30px_rgb(0_0_0/0.3)]"><ChevronsLeftRight className="size-5" /></span>
      </span>
      <input type="range" min={0} max={100} defaultValue={50} onChange={(e) => drag(e.target.value)} aria-label={t("Compare the settings screen before and after", "Einstellungen vorher und nachher vergleichen")} className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  );
}

const layer = "absolute inset-0 grid place-items-center px-5";
const panel = "w-full max-w-[420px] bg-white";
const Switch = ({ className, knob }: { className: string; knob: string }) => <span className={cn("flex items-center justify-end p-0.5", className)}><span className={knob} /></span>;

/** Both screens keep the same rows at the same height, so only the style changes under the slider. */
function Old() {
  const t = useT();
  return (
    <div aria-hidden className={layer} style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}>
      <div className={cn(panel, "h-[326px] rounded-[4px] border border-[#b9c3d6] p-6 font-sans")}>
        <p className="flex h-8 items-center justify-between font-serif text-xl font-bold">{t("Billing settings", "Abrechnung")} <span className="bg-[#f2b33d] px-1.5 text-xs">PRO</span></p>
        <p className="mt-4 text-xs font-bold uppercase text-[#3f6fd8]">{t("Company name", "Firmenname")}</p>
        <p className="mt-1.5 flex h-10 items-center border-b-2 border-ink/30 font-serif text-base">Acme GmbH</p>
        <p className="mt-3.5 text-sm italic text-ink/70">{t("invoice e-mail:", "Rechnungs-Mail:")}</p>
        <p className="mt-1 flex h-10 items-center rounded-[2px] bg-[#e8edf8] px-2 text-sm">billing@acme.io</p>
        <p className="mt-3.5 flex h-7 items-center justify-between text-base font-bold">{t("Monthly Invoices", "Monatliche Rechnung")} <Switch className="h-5 w-11 rounded-[3px] bg-[#58a55c]" knob="size-4 rounded-[2px] bg-white" /></p>
        <p className="mt-4 flex h-10 items-center gap-2 whitespace-nowrap text-sm">
          <span className="rounded-[3px] bg-[#3f6fd8] px-3 py-1.5 font-bold uppercase text-white">{t("Save", "Speichern")}</span>
          <span className="rounded-full border-2 border-[#b4525c] px-3 py-1 text-[#9c3f4a]">{t("cancel", "abbrechen")}</span>
          <span className="ml-auto font-serif underline max-sm:hidden">{t("Upgrade!", "Upgrade!")}</span>
        </p>
      </div>
    </div>
  );
}

function New() {
  const t = useT();
  const label = "text-sm text-ink/70";
  const field = "flex h-10 items-center rounded-[12px] px-3.5 text-base inset-ring inset-ring-ink/20";
  return (
    <div aria-hidden className={cn(layer, "bg-[#e9ece7]")} style={{ clipPath: "inset(0 0 0 var(--pos))" }}>
      <div className={cn(panel, "h-[326px] rounded-[22px] p-6 font-sans shadow-[0_24px_50px_-24px_rgb(0_0_0/0.25)]")}>
        <p className="flex h-8 items-center justify-between font-display text-xl font-semibold">{t("Billing settings", "Abrechnung")} <span className="rounded-full bg-ink px-2.5 py-1 text-xs text-primary">Pro</span></p>
        <p className={cn(label, "mt-3.5")}>{t("Company name", "Firmenname")}</p>
        <p className={cn(field, "mt-1")}>Acme GmbH</p>
        <p className={cn(label, "mt-3.5")}>{t("Invoice email", "E-Mail für Rechnungen")}</p>
        <p className={cn(field, "mt-1")}>billing@acme.io</p>
        <p className="mt-3.5 flex h-7 items-center justify-between text-base">{t("Monthly invoices", "Monatliche Rechnung")} <Switch className="h-6 w-11 rounded-full bg-ink" knob="size-5 rounded-full bg-primary" /></p>
        <p className="mt-4 flex h-10 items-center gap-2 whitespace-nowrap text-sm font-semibold">
          <span className="rounded-full bg-primary px-5 py-2.5">{t("Save", "Speichern")}</span>
          <span className="rounded-full px-5 py-2.5 inset-ring inset-ring-ink/25">{t("Cancel", "Abbrechen")}</span>
          <span className="ml-auto underline underline-offset-4 max-sm:hidden">Upgrade</span>
        </p>
      </div>
    </div>
  );
}
