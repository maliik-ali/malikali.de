"use client";

import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { useT } from "@/components/site/lang";

/** Drag (or use the arrow keys) to compare the old page with the redesigned one. */
export function BeforeAfterSlider({ before, after, beforeAlt, afterAlt }: { before: string; after: string; beforeAlt: string; afterAlt: string }) {
  const t = useT();
  const [pos, setPos] = useState(50);
  const tag = "pointer-events-none absolute top-3 rounded-full px-2.5 py-1.5 font-display text-xs font-medium uppercase tracking-[0.04em] md:top-5 md:tracking-[0.16em] md:px-4 md:py-2";
  return (
    <div className="relative aspect-video select-none overflow-hidden r-card bg-[#ededed] has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={before} alt={beforeAlt} width={1000} height={725} loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={after}
        alt={afterAlt}
        width={1000}
        height={725}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-top"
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
