"use client";

import { useRef, useState } from "react";
import { ChevronsLeftRight, RotateCcw } from "lucide-react";
import { useT } from "@/components/site/lang";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Tr = ReturnType<typeof useT>;

/** Areas of the old screen in percent of the stage (the 1000 × 725 image, cut to 16:9 from the top). */
const findings = (t: Tr) => [
  { box: [39.9, 13, 34.4, 8.6], label: "below-right", text: t("Two Menus Compete", "Zwei Menüs konkurrieren") },
  { box: [26, 33.6, 29.4, 13.2], label: "above-right", text: t("Headline Shows No Benefit", "Überschrift ohne Nutzen") },
  { box: [26, 47, 9.6, 4.8], label: "right", text: t("Main Button Is Easy to Miss", "Haupt-Button geht unter") },
  { box: [26, 59.2, 48.2, 32.4], label: "below-left", text: t("Long Link Lists, Hard to Scan", "Lange Linklisten, schwer zu erfassen") },
];

const SCAN = 3; // seconds from top to bottom; constant speed, so it reads as a machine
const corners = ["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"];

/**
 * A scan line reads the old screen, marks what is wrong, then the redesign sweeps in.
 * It ends as a normal before/after slider. With reduced motion it is only the slider.
 * Idea: shots "scanline-annotate-focus" and "before-after-slider-scrub" from video-shotcraft, rebuilt with GSAP.
 */
export function UxScan() {
  const t = useT();
  const list = findings(t);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const [found, setFound] = useState(0);
  const [done, setDone] = useState(true);

  useGSAP(
    () => {
      if (!window.matchMedia(MOTION_OK).matches) return;
      const q = gsap.utils.selector(root);
      const marks = q("[data-mark]");
      setDone(false);

      const line = gsap.timeline({ paused: true });
      line
        .set(stage.current, { "--pos": "100%" }, 0)
        .set(q("[data-after]"), { opacity: 0 }, 0)
        .fromTo(q("[data-line]"), { top: "0%" }, { top: "100%", duration: SCAN, ease: "none" }, 0.4)
        .fromTo(q("[data-line]"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.4)
        .to(q("[data-line]"), { opacity: 0, duration: 0.25 }, 0.4 + SCAN - 0.2);

      // A mark appears only after the line has passed the lower edge of its area
      let last = 0;
      list.forEach(({ box }, i) => {
        const at = Math.max(0.4 + (SCAN * (box[1] + box[3])) / 100, last + 0.4);
        last = at;
        line
          .fromTo(marks[i], { opacity: 0, inset: "-28px" }, { opacity: 1, inset: "0px", duration: 0.55, ease: "back.out(2)" }, at)
          .fromTo(q("[data-flash]")[i], { opacity: 0.35 }, { opacity: 0, duration: 0.6, ease: "none" }, at + 0.1)
          .fromTo(q("[data-tag]")[i], { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.4, ease: "steps(14)" }, at + 0.18)
          .fromTo(q("[data-count]")[0], { textContent: i }, { textContent: i + 1, duration: 0.01, snap: "textContent", onStart: () => setFound(i + 1), immediateRender: false }, at);
      });

      const sweep = last + 1.7;
      line
        .to([marks, q("[data-tag]")], { opacity: 0, duration: 0.3 }, sweep - 0.15)
        .set(q("[data-after]"), { opacity: 1, onComplete: () => setDone(true) }, sweep)
        // Fast throw, small rebound, then a slow way back to the middle
        .to(stage.current, { "--pos": "14%", duration: 0.55, ease: "power3.out" }, sweep)
        .to(stage.current, { "--pos": "20%", duration: 0.4, ease: "power2.inOut" }, ">")
        .to(stage.current, { "--pos": "50%", duration: 1.6, ease: "power2.inOut" }, ">0.7");
      tl.current = line;

      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          line.play();
        },
        { threshold: 0.55 }
      );
      io.observe(stage.current!);
      return () => io.disconnect();
    },
    { scope: root }
  );

  /** The visitor takes over the slider: skip whatever is still playing. */
  const drag = (value: string) => {
    tl.current?.progress(1);
    stage.current!.style.setProperty("--pos", `${value}%`);
  };
  const replay = () => {
    setFound(0);
    setDone(false);
    range.current!.value = "50";
    tl.current?.restart();
  };

  const chip = "pointer-events-none absolute top-3 rounded-full px-2.5 py-1.5 font-display text-xs font-medium uppercase tracking-[0.04em] md:top-5 md:px-4 md:py-2 md:tracking-[0.16em]";
  return (
    <div ref={root}>
      <div ref={stage} style={{ "--pos": "50%" } as React.CSSProperties} className="r-card relative aspect-video select-none overflow-hidden bg-[#ededed] has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/mathebibel-before.webp" alt={t("Old home screen of the EdTech platform: long lists of text links under four topics", "Alte Startseite der EdTech-Plattform: lange Listen mit Textlinks unter vier Themen")} width={1000} height={725} className="absolute inset-0 size-full object-cover object-top" />

        <div aria-hidden className="pointer-events-none absolute inset-0">
          {list.map(({ box: [left, top, width, height], label, text }, i) => (
            <div key={text} className="absolute" style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}>
              <div data-mark className="absolute inset-0 opacity-0">
                {corners.map((c) => <span key={c} className={cn("absolute size-2 border-ink md:size-4", c)} />)}
                <span data-flash className="absolute inset-0 bg-primary opacity-0" />
              </div>
              <span
                data-tag
                style={{ clipPath: "inset(0 100% 0 0)" }}
                className={cn(
                  "absolute flex items-center gap-2 whitespace-nowrap rounded-full bg-ink p-0.5 font-display text-sm font-medium text-white md:p-1 md:pr-4",
                  label === "above-right" && "bottom-full right-0 mb-1 md:mb-2",
                  label === "below-left" && "left-0 top-full mt-0.5 md:mt-1.5",
                  label === "below-right" && "right-0 top-full mt-1 md:mt-2",
                  label === "right" && "left-full top-1/2 ml-1.5 -translate-y-1/2 md:ml-3"
                )}
              >
                <span className="grid size-5 place-items-center rounded-full bg-primary text-xs text-ink md:size-7 md:text-sm">{i + 1}</span>
                <span className="hidden md:inline">{text}</span>
              </span>
            </div>
          ))}
          <div data-line className="absolute inset-x-0 h-0 opacity-0">
            <span className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-primary/45 to-transparent md:h-40" />
            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-ink" />
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/mathebibel-after.webp" alt={t("Redesigned home screen of the EdTech platform: clear headline, two buttons and four topic cards", "Neu gestaltete Startseite der EdTech-Plattform: klare Überschrift, zwei Buttons und vier Themenkarten")} width={1000} height={725} className="absolute inset-0 size-full object-cover object-top" style={{ clipPath: "inset(0 0 0 var(--pos))" }} />
        <span className={cn(chip, "left-3 bg-ink text-white md:left-5")}>{t("Before", "Vorher")}</span>
        <span data-after className={cn(chip, "right-3 bg-primary text-ink md:right-5")}>{t("After", "Nachher")}</span>
        <span data-after aria-hidden className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-primary" style={{ left: "var(--pos)" }}>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-primary text-ink shadow-[0_10px_30px_rgb(0_0_0/0.45)] md:size-[52px]"><ChevronsLeftRight className="size-5" /></span>
        </span>
        <input
          ref={range}
          type="range"
          min={0}
          max={100}
          defaultValue={50}
          onChange={(e) => drag(e.target.value)}
          aria-label={t("Compare before and after", "Vorher und nachher vergleichen")}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>

      <ul className="sr-only">{list.map((f) => <li key={f.text}>{f.text}</li>)}</ul>
      <div className="r-inner mt-3.5 flex min-h-16 items-center gap-4 bg-ink py-3 pl-5 pr-3 text-white md:gap-6 md:pl-7">
        <p aria-hidden className="t-label shrink-0 text-primary tabular-nums"><span data-count>{list.length}</span> / {list.length}</p>
        <p aria-hidden className="min-w-0 flex-1 font-sans text-sm md:text-base">
          {done ? t("+15% conversion rate after the redesign", "+15 % Conversion-Rate nach dem Redesign") : found ? list[found - 1].text : t("Scanning the old screen …", "Alter Screen wird geprüft …")}
        </p>
        <button type="button" onClick={replay} aria-label={t("Play again", "Noch einmal abspielen")} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 transition-colors hover:bg-primary hover:text-ink motion-reduce:hidden">
          <RotateCcw className="size-4" />
        </button>
      </div>
    </div>
  );
}
