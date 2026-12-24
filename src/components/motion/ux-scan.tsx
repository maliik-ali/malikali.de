"use client";

import { useRef } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { useT } from "@/components/site/lang";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Tr = ReturnType<typeof useT>;

/** Problems on the old MatheBibel home screen: areas in percent of the stage (the 1000 × 725 image, cut to 16:9 from the top). */
const findings = (t: Tr) => [
  { box: [39.9, 13, 34.4, 8.6], label: "right", text: t("Two menus compete", "Doppelte Menüs") },
  { box: [26, 33.6, 29.4, 13.2], label: "above-right", text: t("Headline shows no benefit", "Überschrift ohne Nutzen") },
  { box: [26, 47, 9.6, 4.8], label: "right", text: t("Main button is easy to miss", "Haupt-Button geht unter") },
  { box: [26, 59.2, 48.2, 32.4], label: "below-left", text: t("Long link lists, hard to scan", "Lange Linklisten, schwer zu erfassen") },
];

const SCAN = 3; // seconds from top to bottom; constant speed, so it reads as a machine
const corners = ["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"];

/**
 * A scan line reads the old screen, marks what is wrong, then the redesign sweeps in.
 * It ends as a normal before/after slider. With reduced motion it is only the slider.
 * Idea: shots "scanline-annotate-focus" and "before-after-slider-scrub" from video-shotcraft, rebuilt with GSAP.
 */
export function UxScan({ before, after, beforeAlt, afterAlt }: { before: string; after: string; beforeAlt: string; afterAlt: string }) {
  const t = useT();
  const list = findings(t);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      if (!window.matchMedia(MOTION_OK).matches) return;
      const q = gsap.utils.selector(root);
      const marks = q("[data-mark]");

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
          // Narrow screens: one caption at a time instead of the text in each tag
          .set(q("[data-caption]"), { opacity: (k) => (k === i ? 1 : 0) }, at + 0.18);
      });

      const sweep = last + 1.7;
      line
        .to([marks, q("[data-tag]"), q("[data-caption]")], { opacity: 0, duration: 0.3 }, sweep - 0.15)
        .set(q("[data-after]"), { opacity: 1 }, sweep)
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

  const chip = "pointer-events-none absolute top-3 rounded-full px-2.5 py-1.5 font-display text-xs font-medium uppercase tracking-[0.04em] md:top-5 md:px-4 md:py-2 md:tracking-[0.16em]";
  return (
    <div ref={root} className="@container min-w-0">
      <div ref={stage} style={{ "--pos": "50%" } as React.CSSProperties} className="r-card relative aspect-video select-none overflow-hidden bg-[#ededed] has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={beforeAlt} width={1000} height={725} className="absolute inset-0 size-full object-cover object-top" />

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
                  "absolute flex items-center gap-2 whitespace-nowrap rounded-full bg-ink p-0.5 font-display text-xs font-medium text-white @[600px]:pr-3 @[900px]:p-1 @[900px]:pr-4 @[900px]:text-sm",
                  label === "above-right" && "bottom-full right-0 mb-1 @[900px]:mb-2",
                  label === "below-left" && "left-full top-1/2 ml-1.5 -translate-y-1/2 @[600px]:left-0 @[600px]:top-full @[600px]:ml-0 @[600px]:mt-0.5 @[600px]:translate-y-0 @[900px]:mt-1.5",
                  label === "right" && "left-full top-1/2 ml-1.5 -translate-y-1/2 @[900px]:ml-3"
                )}
              >
                <span className="grid size-5 place-items-center rounded-full bg-primary text-xs text-ink @[900px]:size-7 @[900px]:text-sm">{i + 1}</span>
                <span className="hidden @[600px]:inline">{text}</span>
              </span>
            </div>
          ))}
          {list.map(({ text }) => (
            <span key={text} data-caption className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-display text-xs font-medium text-white opacity-0 @[600px]:hidden">
              {text}
            </span>
          ))}
          <div data-line className="absolute inset-x-0 h-0 opacity-0">
            <span className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-primary/45 to-transparent md:h-40" />
            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-ink" />
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={afterAlt} width={1000} height={725} className="absolute inset-0 size-full object-cover object-top" style={{ clipPath: "inset(0 0 0 var(--pos))" }} />
        <span className={cn(chip, "left-3 bg-ink text-white md:left-5")}>{t("Before", "Vorher")}</span>
        <span data-after className={cn(chip, "right-3 bg-primary text-ink md:right-5")}>{t("After", "Nachher")}</span>
        <span data-after aria-hidden className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-primary" style={{ left: "var(--pos)" }}>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-primary text-ink shadow-[0_10px_30px_rgb(0_0_0/0.45)] md:size-[52px]"><ChevronsLeftRight className="size-5" /></span>
        </span>
        <input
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
    </div>
  );
}
