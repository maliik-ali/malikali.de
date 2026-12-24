"use client";

import { Check, Component, Image as ImageIcon, MousePointer2, Play, SlidersHorizontal } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { useLang } from "@/components/site/lang";
import { aboutImage } from "@/content/site";
import { tr } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/*
 * Small drawn pictures for the three steps. Decorative: the card text says the same.
 * Each one plays once when it scrolls into view; with reduced motion the parts only fade in.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const from = (x: number, y: number, delay: number, scale = 1) => ({
  variants: { off: { opacity: 0, x, y, scale }, on: { opacity: 1, x: 0, y: 0, scale: 1, transition: { delay, duration: 0.7, ease } } },
});

export function StepPicture({ step }: { step: number }) {
  const Picture = [FormPicture, RedesignPicture, ReviewPicture][step];
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden
        initial="off"
        whileInView="on"
        viewport={{ once: true, amount: 0.5 }}
        className="r-inner grid h-[310px] place-items-center overflow-hidden bg-background bg-[radial-gradient(rgb(255_255_255/0.13)_1px,transparent_1px)] [background-size:18px_18px]"
      >
        <Picture />
      </motion.div>
    </MotionConfig>
  );
}

function Tick({ delay }: { delay: number }) {
  return (
    <motion.span {...from(0, 0, delay, 0.3)} className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-ink">
      <Check className="size-3" strokeWidth={3.5} />
    </motion.span>
  );
}

/** The intake form, filled in line by line. */
function FormPicture() {
  const t = tr(useLang());
  const fields = [
    [t("Product link", "Produktlink"), "app.yourproduct.com"],
    [t("Test login", "Test-Login"), "demo@yourproduct.com"],
    [t("What should improve?", "Was soll besser werden?"), t("More paying customers", "Mehr zahlende Kunden")],
  ];
  return (
    <motion.div {...from(0, 30, 0)} className="w-[88%] max-w-[300px] rounded-[20px] bg-white p-5 font-sans text-ink shadow-2xl">
      <p className="font-display text-base font-semibold">{t("Your project", "Ihr Projekt")}</p>
      {fields.map(([label, value], i) => (
        <div key={label} className="mt-3">
          <p className="text-xs text-ink/65">{label}</p>
          <p className="mt-1 flex h-9 items-center justify-between gap-2 rounded-[10px] bg-[#f3f5f2] px-3 text-xs font-medium">
            <motion.span {...from(-8, 0, 0.5 + i * 0.45)} className="truncate">{value}</motion.span>
            <Tick delay={0.75 + i * 0.45} />
          </p>
        </div>
      ))}
    </motion.div>
  );
}

/** The crowded old screen, and the new one sliding in front of it. */
function RedesignPicture() {
  const t = tr(useLang());
  const line = (className: string) => <span className={cn("block rounded-full", className)} />;
  const bar = (dot: string, bg: string) => <span className={cn("flex gap-1 px-3 py-2", bg)}>{[0, 1, 2].map((i) => <span key={i} className={cn("size-1.5 rounded-full", dot)} />)}</span>;
  return (
    <div className="relative h-[230px] w-[88%] max-w-[310px]">
      <motion.div {...from(0, 20, 0)} className="absolute left-0 top-0 w-[64%]">
        <div className="-rotate-3 overflow-hidden rounded-[14px] bg-[#3a3a3a]">
          {bar("bg-white/25", "bg-[#444]")}
          <div className="grid h-[122px] grid-cols-[1fr_2fr] content-start gap-2 overflow-hidden p-3">
            {[7, 7].map((rows, k) => <div key={k} className="space-y-1.5">{Array.from({ length: rows }, (_, i) => <span key={i} className={cn("block h-2 bg-white/15", i % 3 === 0 && "w-4/5 bg-white/25")} />)}</div>)}
          </div>
        </div>
      </motion.div>
      <motion.div {...from(50, 30, 0.6)} className="absolute bottom-0 right-0 w-[76%] overflow-hidden rounded-[14px] bg-white shadow-2xl">
        {bar("bg-ink/25", "bg-[#f3f5f2]")}
        <div className="p-4">
          {line("h-3 w-3/5 bg-ink")}
          {line("mt-2 h-1.5 w-4/5 bg-ink/20")}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className={cn("rounded-[8px] p-2", i === 1 ? "bg-ink" : "bg-[#f3f5f2]")}>
                {line(cn("h-1.5 w-1/2", i === 1 ? "bg-white" : "bg-ink/40"))}
                {line(cn("mt-5 h-3", i === 1 ? "bg-primary" : "bg-ink/15"))}
              </div>
            ))}
          </div>
          <span className="mt-4 inline-block rounded-full bg-primary px-4 py-1.5 font-sans text-xs font-semibold text-ink">{t("Start free trial", "Kostenlos testen")}</span>
        </div>
      </motion.div>
      <motion.span {...from(40, 40, 1.3)} className="absolute bottom-1 left-[61%]"><MousePointer2 className="size-7 fill-ink text-white" /></motion.span>
    </div>
  );
}

/** One comment, one revision, then the files for the developers. */
function ReviewPicture() {
  const t = tr(useLang());
  const files = [
    [SlidersHorizontal, "Specs"],
    [Component, t("States", "Zustände")],
    [ImageIcon, "Assets"],
    [Play, "Video"],
  ] as const;
  return (
    <div className="w-[88%] max-w-[310px] font-sans text-xs">
      <motion.div {...from(-24, 0, 0.1)} className="flex items-end gap-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white font-semibold text-ink">{t("You", "Sie")}</span>
        <p className="rounded-[16px] rounded-bl-[4px] bg-white px-4 py-3 text-ink">{t("Can we show the yearly plan first?", "Können wir das Jahresabo zuerst zeigen?")}</p>
      </motion.div>
      <motion.div {...from(24, 0, 0.8)} className="mt-3 flex items-end justify-end gap-2.5">
        <p className="flex items-center gap-2 rounded-[16px] rounded-br-[4px] bg-[#2b2b2b] px-4 py-3 text-white">{t("Done, have a look.", "Erledigt, schauen Sie mal.")} <Tick delay={1.2} /></p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={aboutImage} alt="" loading="lazy" className="size-8 shrink-0 rounded-full object-cover object-[50%_20%]" />
      </motion.div>
      <div className="mt-6 grid grid-cols-2 gap-2">
        {files.map(([Icon, label], i) => (
          <motion.span key={label} {...from(0, 14, 1.5 + i * 0.12)} className="flex items-center gap-2.5 rounded-[12px] border border-white/12 bg-[#1b1b1b] px-3.5 py-2.5 font-semibold text-white">
            <Icon className="size-4 text-primary" />{label}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
