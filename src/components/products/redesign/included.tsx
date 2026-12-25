"use client";

import { Check, MousePointer2, Play } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/site/lang";
import { aboutImage } from "@/content/site";
import { tr } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/*
 * "Included with every result": six panels in one row, one of them open with its picture.
 * The next panel opens by itself while the card is on screen, also under the mouse. A click opens a
 * panel at once and it stays a little longer. Keyboard focus pauses it; reduced motion turns it off.
 * Below lg the same six are a list. Every open item there has the same height, so the page never jumps.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const STEP = 3000;
const STEP_AFTER_CLICK = 7000;

export function Included() {
  const t = tr(useLang());
  const items = [
    { title: t("Your key screens, redesigned", "Ihre wichtigsten Screens, neu gestaltet"), text: t("In Figma, for desktop and mobile.", "In Figma, für Desktop und Mobile.") },
    { title: t("A reason for every change", "Ein Grund für jede Änderung"), text: t("A short note on each screen: where users drop off and what the new design does about it.", "Eine kurze Notiz pro Screen: wo Nutzer abspringen und was das neue Design dagegen tut.") },
    { title: t("Clickable prototype", "Klickbarer Prototyp"), text: t("Click through it, share it with your team, test it with users.", "Zum Durchklicken, Teilen im Team und Testen mit Nutzern.") },
    { title: t("Developer-ready handoff", "Übergabe für Entwickler"), text: t("Specs, states and assets your team can build from.", "Specs, Zustände und Assets, mit denen Ihr Team direkt bauen kann.") },
    { title: t("10-minute video walkthrough", "Video-Erklärung, 10 Minuten"), text: t("Recorded, so nobody needs a meeting.", "Aufgezeichnet, damit niemand ein Meeting braucht.") },
    { title: t("You own everything", "Alles gehört Ihnen"), text: t("All Figma files and assets are yours, with no subscription.", "Alle Figma-Dateien und Assets gehören Ihnen, ohne Abo.") },
  ];

  const card = useRef<HTMLDivElement>(null);
  const inView = useInView(card, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(0);
  const [held, setHeld] = useState(false);
  const [picked, setPicked] = useState(false);
  const playing = inView && !held && !reduced;
  const count = items.length;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setPicked(false);
      setOpen((i) => (i + 1) % count);
    }, picked ? STEP_AFTER_CLICK : STEP);
    return () => clearTimeout(timer);
  }, [playing, open, picked, count]);

  const pick = (i: number) => {
    setPicked(true);
    setOpen(i);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={card}
        className="r-card bg-ink p-2.5 text-white md:p-3"
        onFocus={(e) => setHeld(e.target.matches(":focus-visible"))}
        onBlur={() => setHeld(false)}
      >
        <div className="flex flex-col gap-1.5 px-4 pb-6 pt-5 md:flex-row md:items-center md:justify-between md:px-6">
          <h3 className="t-h3 text-balance">
            {t("Included", "Alles dabei")} <span className="text-white/55">{t("with every result", "bei jedem Ergebnis")}</span>
          </h3>
          <p className="font-sans text-base text-white/65">{t("Six things, one fixed price.", "Sechs Dinge, ein Festpreis.")}</p>
        </div>

        {/* large screens: one row. Closed panels are 84px wide, the open one takes the rest. */}
        <div className="@container hidden lg:block">
          <ul className="flex h-[400px] gap-2.5">
            {items.map(({ title, text }, i) => {
              const on = i === open;
              return (
                <li
                  key={title}
                  className={cn(
                    "r-inner relative shrink-0 overflow-hidden transition-[width,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    on ? "w-[calc(100cqw-470px)] bg-[#1b1b1b]" : "w-[84px] bg-[#161616] hover:bg-[#222]",
                  )}
                >
                  <div
                    id={`included-row-${i}`}
                    className={cn("absolute inset-y-0 left-0 grid w-[calc(100cqw-470px)] grid-cols-[210px_1fr] transition-opacity xl:grid-cols-[250px_1fr]", on ? "opacity-100 delay-300 duration-400" : "invisible opacity-0")}
                  >
                    <div className="flex flex-col justify-end p-6 xl:p-7">
                      <p className="t-h4">{title}</p>
                      <p className="mt-2 text-pretty font-sans text-base leading-relaxed text-white/65">{text}</p>
                    </div>
                    <PictureBox className="h-full" step={i} show={on} size="scale-[0.6] xl:scale-[0.84]" />
                  </div>
                  <h4 className="absolute inset-0">
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`included-row-${i}`}
                      onClick={() => pick(i)}
                      className={cn("r-inner relative size-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary", on ? "cursor-default" : "cursor-pointer")}
                    >
                      <Tick on={on} className="absolute left-6 top-6" />
                      <span className={cn("t-h4 absolute bottom-6 left-[42px] -translate-x-1/2 rotate-180 whitespace-nowrap text-white/80 transition-opacity [writing-mode:vertical-rl]", on ? "opacity-0 duration-100" : "delay-300 duration-300")}>{title}</span>
                    </button>
                  </h4>
                </li>
              );
            })}
          </ul>
        </div>

        {/* phone and tablet: the same six, one under the other */}
        <ul className="grid gap-2 lg:hidden">
          {items.map(({ title, text }, i) => {
            const on = i === open;
            return (
              <li key={title} className={cn("r-inner overflow-hidden transition-colors duration-500", on ? "bg-[#1b1b1b]" : "bg-[#161616]")}>
                <h4>
                  <button type="button" aria-expanded={on} aria-controls={`included-list-${i}`} onClick={() => pick(i)} className="r-inner flex w-full cursor-pointer items-center gap-3.5 px-4 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary">
                    <Tick on={on} />
                    <span className={cn("t-h4", !on && "text-white/80")}>{title}</span>
                  </button>
                </h4>
                <motion.div id={`included-list-${i}`} initial={false} animate={{ height: on ? "auto" : 0, visibility: on ? "visible" : "hidden" }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="min-h-[98px] text-pretty px-4 pb-5 font-sans text-base leading-relaxed text-white/65 sm:min-h-[72px]">{text}</p>
                  <PictureBox className="h-[230px] sm:h-[330px]" step={i} show={on} size="scale-[0.62] sm:scale-90" />
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </MotionConfig>
  );
}

function Tick({ on, className }: { on: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500", on ? "bg-primary text-ink" : "bg-white/10 text-white/80", className)}>
      <Check className="size-4" strokeWidth={3} />
    </span>
  );
}

/* ---- the pictures: drawn, decorative, they play each time their panel opens ---- */

function PictureBox({ step, show, size, className }: { step: number; show: boolean; size: string; className?: string }) {
  const Picture = [ScreensPicture, NotePicture, PrototypePicture, SpecsPicture, VideoPicture, FilesPicture][step];
  return (
    <div aria-hidden className={cn("relative overflow-hidden bg-[radial-gradient(rgb(255_255_255/0.12)_1px,transparent_1px)] [background-size:18px_18px]", className)}>
      <AnimatePresence>
        {show && (
          <motion.div key="picture" exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className={cn("absolute left-1/2 top-1/2 -translate-1/2", size)}>
            <Picture />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const enter = (x: number, y: number, delay: number, scale = 1) => ({
  initial: { opacity: 0, x, y, scale },
  animate: { opacity: 1, x: 0, y: 0, scale: 1 },
  transition: { delay, duration: 0.6, ease },
});

const Bar = ({ className }: { className: string }) => <span className={cn("block rounded-full", className)} />;

function Desktop({ className }: { className?: string }) {
  return (
    <div className={cn("w-[400px] overflow-hidden rounded-[14px] bg-white", className)}>
      <div className="flex gap-1.5 bg-[#e9ece7] px-3.5 py-2.5">{[0, 1, 2].map((i) => <Bar key={i} className="size-2 bg-ink/20" />)}</div>
      <div className="grid grid-cols-[70px_1fr]">
        <div className="space-y-3 border-r border-ink/8 p-3.5">
          <Bar className="h-2.5 w-8 bg-ink" />
          {[0, 1, 2, 3, 4].map((i) => <Bar key={i} className={cn("h-2", i === 1 ? "bg-primary" : "bg-ink/12")} />)}
        </div>
        <div className="p-5">
          <Bar className="h-3.5 w-2/5 bg-ink" />
          <Bar className="mt-2.5 h-2 w-3/5 bg-ink/15" />
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className={cn("h-[104px] rounded-[10px] p-2.5", i === 1 ? "bg-ink" : "bg-[#f3f5f2]")}>
                <Bar className={cn("h-2 w-1/2", i === 1 ? "bg-white" : "bg-ink/35")} />
                <Bar className={cn("mt-14 h-3.5", i === 1 ? "bg-primary" : "bg-ink/12")} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScreensPicture() {
  return (
    <div className="relative">
      <motion.div {...enter(0, 24, 0.2)}><Desktop /></motion.div>
      <motion.div {...enter(40, 0, 0.55)} className="absolute -bottom-12 -right-2 w-[118px] rounded-[22px] border-[5px] border-[#2b2b2b] bg-white p-3">
        <Bar className="mx-auto h-1.5 w-7 bg-ink/20" />
        <Bar className="mt-3 h-2.5 w-3/4 bg-ink" />
        <Bar className="mt-1.5 h-1.5 bg-ink/15" />
        <div className="mt-3 h-14 rounded-[8px] bg-[#f3f5f2]" />
        <Bar className="mt-3 h-5 bg-primary" />
      </motion.div>
    </div>
  );
}

function NotePicture() {
  const t = tr(useLang());
  return (
    <div className="relative">
      <Desktop className="opacity-45" />
      <motion.div {...enter(0, 16, 0.4, 0.85)} className="absolute left-[110px] top-[92px] w-[270px] rounded-[18px] rounded-tl-[4px] bg-white p-5 font-sans text-sm text-ink shadow-2xl">
        <p className="font-semibold">{t("Pricing page", "Preisseite")}</p>
        <p className="mt-1.5 leading-relaxed text-ink/70">{t("Users can’t tell the plans apart. Now one plan is marked as the best fit.", "Nutzer erkennen keinen Unterschied. Jetzt ist ein Tarif als passend markiert.")}</p>
      </motion.div>
    </div>
  );
}

function PrototypePicture() {
  return (
    <div className="relative">
      <Desktop />
      <motion.span initial={{ x: 90, y: 70 }} animate={{ x: 0, y: 0 }} transition={{ delay: 0.4, duration: 0.9, ease }} className="absolute left-[252px] top-[196px]">
        <motion.span className="block" animate={{ scale: [1, 0.8, 1] }} transition={{ delay: 1.4, duration: 0.3 }}><MousePointer2 className="size-9 fill-ink text-white" /></motion.span>
      </motion.span>
    </div>
  );
}

function SpecsPicture() {
  const specs = [["button", "primary"], ["height", "48px"], ["radius", "24px"], ["color", "#C9F31D"], ["states", "hover, focus, off"]];
  return (
    <div className="w-[360px] rounded-[18px] bg-[#262626] p-7 font-mono text-base leading-loose text-white/65">
      {specs.map(([name, value], i) => <motion.p key={name} {...enter(-12, 0, 0.3 + i * 0.15)}>{name}: <span className={i ? "text-white" : "text-primary"}>{value}</span></motion.p>)}
    </div>
  );
}

function VideoPicture() {
  return (
    <div className="relative">
      <Desktop className="opacity-60" />
      <span className="absolute left-1/2 top-[42%] grid size-16 -translate-1/2 place-items-center rounded-full bg-primary text-ink"><Play className="size-6 fill-current" /></span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={aboutImage} alt="" loading="lazy" className="absolute bottom-10 left-4 size-16 rounded-full border-[3px] border-white object-cover object-[50%_20%]" />
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 0.6 }} transition={{ delay: 0.3, duration: 2.6, ease: "linear" }} className="h-full origin-left bg-primary" />
      </div>
    </div>
  );
}

function FilesPicture() {
  const t = tr(useLang());
  const files = [t("Key screens", "Wichtige Screens"), t("Prototype", "Prototyp"), t("Specs and assets", "Specs und Assets")];
  return (
    <div className="grid w-[340px] gap-2.5 font-sans">
      {files.map((file, i) => (
        <motion.p key={file} {...enter(0, 16, 0.3 + i * 0.14)} className="flex items-center justify-between rounded-[18px] bg-[#262626] px-5 py-4 font-semibold">
          {file}<span className="rounded-full bg-primary px-3 py-1 text-xs text-ink">{t("Yours", "Ihres")}</span>
        </motion.p>
      ))}
    </div>
  );
}
