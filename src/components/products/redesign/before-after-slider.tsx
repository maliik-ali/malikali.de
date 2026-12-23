"use client";

import { useState } from "react";
import { ChevronsLeftRight, X } from "lucide-react";
import { useT } from "@/components/site/lang";
import { framer } from "@/lib/utils";

const Line = ({ w }: { w: string }) => <span className="h-[2.2%] min-h-[3px] rounded-sm bg-[#6b6b6b]" style={{ width: w }} />;
const Ad = ({ className }: { className: string }) => (
  <span className={`grid place-items-center rounded-sm border border-dashed border-[#8a8a8a] bg-[#b9b9b9] font-sans text-[clamp(9px,1vw,13px)] font-semibold text-[#3d3d3d] ${className}`}>Ad</span>
);

/** Drawn stand-in for the old page: dense text, ads and a popup. Replace with a real screenshot when there is one. */
function OldPageSketch() {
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

/** Drag (or use the arrow keys) to compare the old page with the redesigned one. */
export function BeforeAfterSlider() {
  const t = useT();
  const [pos, setPos] = useState(38);
  const tag = "pointer-events-none absolute top-3 rounded-full px-3 py-1.5 font-display text-[11px] font-medium uppercase tracking-[0.16em] md:top-5 md:px-4 md:py-2 md:text-xs";
  return (
    <div className="relative aspect-video select-none overflow-hidden rounded-[20px] has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary md:rounded-[28px]">
      <OldPageSketch />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={framer("p6u39FZ2xCRqPa71L2UsjzDprU.png")}
        alt={t("Redesigned home screen of the EdTech platform: clear headline, two buttons and four topic cards", "Neu gestaltete Startseite der EdTech-Plattform: klare Überschrift, zwei Buttons und vier Themenkarten")}
        width={1600}
        height={900}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      />
      <span className={`${tag} left-3 bg-ink text-white md:left-5`}>{t("Before", "Vorher")}</span>
      <span className={`${tag} right-3 bg-primary text-ink md:right-5`}>{t("After", "Nachher")}</span>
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
