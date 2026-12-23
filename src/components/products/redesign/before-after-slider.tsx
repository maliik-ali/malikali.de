"use client";

import { useState } from "react";
import { ChevronsLeftRight, X } from "lucide-react";
import { useT } from "@/components/site/lang";
import { framer } from "@/lib/utils";

const Line = ({ w }: { w: string }) => <span className="h-[2.2%] min-h-[3px] rounded-sm bg-[#6b6b6b]" style={{ width: w }} />;
const Ad = ({ className }: { className: string }) => (
  <span className={`grid place-items-center rounded-sm border border-dashed border-[#8a8a8a] bg-[#b9b9b9] font-sans text-[clamp(9px,1vw,13px)] font-semibold text-[#3d3d3d] ${className}`}>Ad</span>
);

/*
 * Drawn stand-ins for the old versions, built from the problems named in each case study.
 * Replace them with real screenshots when there are some.
 */

/** Dense text, ads and a popup. */
export function OldLearningPage() {
  return (
    <div className="absolute inset-0 bg-[#8d8d8d]">
      <div className="absolute inset-x-[12%] bottom-0 top-[10%] flex flex-col gap-[3%] bg-[#dcdcdc] p-[2.5%]">
        <Ad className="h-[11%] w-full" />
        <span className="h-[4%] w-full bg-[#a5a5a5]" />
        <div className="flex flex-1 gap-[3%]">
          <div className="flex w-[17%] flex-col gap-[3%]">{["90%", "70%", "85%", "60%", "95%", "75%", "80%", "65%", "90%", "70%"].map((w, i) => <Line key={i} w={w} />)}</div>
          <div className="flex flex-1 flex-col gap-[2.6%]">
            {["70%", "100%", "96%", "100%", "88%"].map((w, i) => <Line key={i} w={w} />)}
            <Ad className="h-[14%] w-full" />
            {["100%", "94%", "100%", "97%", "100%", "82%", "100%", "91%"].map((w, i) => <Line key={i} w={w} />)}
          </div>
          <Ad className="h-[70%] w-[18%]" />
        </div>
      </div>
      <div className="absolute left-[7%] top-[48%] flex h-[34%] w-[27%] flex-col items-center justify-center gap-[9%] rounded bg-white shadow-[0_12px_40px_rgb(0_0_0/0.45)]">
        <X className="absolute right-[4%] top-[6%] size-[8%] text-[#6b6b6b]" />
        <Line w="60%" />
        <Line w="75%" />
        <span className="h-[16%] w-[45%] rounded-sm bg-[#7a7a7a]" />
      </div>
    </div>
  );
}

/** Open bidding: one vague job and an endless list of equal offers. */
export function OldBiddingPage() {
  return (
    <div className="absolute inset-0 bg-[#8d8d8d]">
      <div className="absolute inset-x-[12%] bottom-0 top-[10%] flex gap-[3%] bg-[#dcdcdc] p-[2.5%]">
        <div className="flex w-[27%] flex-col gap-[3%]">
          <span className="h-[5%] w-[80%] bg-[#8a8a8a]" />
          {["100%", "60%"].map((w, i) => <Line key={i} w={w} />)}
          <span className="mt-[8%] grid h-[20%] place-items-center border border-dashed border-[#8a8a8a] font-display text-[clamp(16px,3vw,40px)] font-semibold text-[#6b6b6b]">?</span>
          {["90%", "70%", "95%", "50%"].map((w, i) => <Line key={i} w={w} />)}
        </div>
        <div className="flex flex-1 flex-col gap-[2%]">
          {["72%", "88%", "64%", "92%", "76%", "84%", "68%"].map((w, i) => (
            <div key={i} className="flex h-[13%] items-center gap-[3%] bg-[#cbcbcb] px-[3%]">
              <span className="aspect-square h-[55%] rounded-full bg-[#a5a5a5]" />
              <span className="flex h-full flex-1 flex-col justify-center gap-[14%]"><Line w={w} /><Line w="45%" /></span>
              <span className="font-sans text-[clamp(9px,1vw,13px)] font-semibold text-[#5a5a5a]">€ ?</span>
              <span className="h-[34%] w-[12%] rounded-sm bg-[#9b9b9b]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Study tools that know nothing of each other: notes, flashcards, a tutor chat, a browser full of tabs. */
export function OldStudyTools() {
  const win = "absolute flex flex-col gap-[6%] rounded-[3%] bg-[#dcdcdc] p-[2%] shadow-[0_8px_30px_rgb(0_0_0/0.28)]";
  const bar = <span className="h-[7%] min-h-1 w-full shrink-0 bg-[#a5a5a5]" />;
  return (
    <div className="absolute inset-0 bg-[#8d8d8d]">
      <div className={`${win} left-[5%] top-[17%] h-[44%] w-[27%]`}>{bar}{["90%", "70%", "95%", "60%", "85%"].map((w, i) => <Line key={i} w={w} />)}</div>
      <div className={`${win} left-[52%] top-[8%] h-[40%] w-[30%]`}>{bar}<span className="grid flex-1 place-items-center border border-dashed border-[#8a8a8a] font-display text-[clamp(14px,2.4vw,32px)] font-semibold text-[#6b6b6b]">A = ?</span></div>
      <div className={`${win} left-[21%] top-[47%] h-[46%] w-[31%]`}>
        {bar}
        {["left", "right", "left", "right"].map((side, i) => <span key={i} className={`h-[12%] w-[58%] rounded-sm bg-[#b4b4b4] ${side === "right" ? "self-end" : ""}`} />)}
      </div>
      <div className={`${win} left-[60%] top-[42%] h-[50%] w-[33%]`}>
        <span className="flex h-[9%] shrink-0 gap-[2%]">{[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="flex-1 bg-[#a5a5a5]" />)}</span>
        {["100%", "88%", "96%", "72%", "92%"].map((w, i) => <Line key={i} w={w} />)}
      </div>
    </div>
  );
}

/** Drag (or use the arrow keys) to compare the old page with the redesigned one. */
export function BeforeAfterSlider({ before, after, alt, labels }: { before: React.ReactNode; after: string; alt: string; labels: [string, string] }) {
  const t = useT();
  const [pos, setPos] = useState(38);
  const tag = "pointer-events-none absolute top-3 rounded-full px-2.5 py-1.5 font-display text-xs font-medium uppercase tracking-[0.04em] md:top-5 md:tracking-[0.16em] md:px-4 md:py-2";
  return (
    <div className="relative aspect-video select-none overflow-hidden r-card bg-[#8d8d8d] has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary">
      {before}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={framer(after)}
        alt={alt}
        width={1600}
        height={900}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-top"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      />
      <span className={`${tag} left-3 bg-ink text-white md:left-5`}>{labels[0]}</span>
      <span className={`${tag} right-3 bg-primary text-ink md:right-5`}>{labels[1]}</span>
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-primary" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-primary text-ink shadow-[0_10px_30px_rgb(0_0_0/0.45)] md:size-[52px]"><ChevronsLeftRight className="size-5" /></span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={t("Compare before and after", "Vorher und nachher vergleichen")}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
