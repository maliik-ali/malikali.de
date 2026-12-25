"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const SPEED = 240; // px per second, the same on every side

/**
 * After Magic UI's Border Beam: a light that runs around the outside edge of an r-card.
 * Only `transform` moves, so the browser's compositor runs it and it stays smooth while the page is busy
 * (Magic UI's offset-path version is redrawn on the main thread and stutters).
 * The parent needs `relative isolate` and its background color in --beam-card, which covers the middle to leave only the edge visible.
 * `light` colors the beam through currentColor. Hidden for reduced motion.
 */
export function BorderBeam({ light = "text-primary" }: { light?: string }) {
  const frame = useRef<HTMLSpanElement>(null);
  const beam = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!frame.current || !beam.current) return;
    const box = frame.current;
    const el = beam.current;
    let run: Animation | undefined;
    const start = () => {
      const w = box.offsetWidth;
      const h = box.offsetHeight;
      if (!w || !h) return;
      const progress = run?.effect?.getComputedTiming().progress ?? 0;
      run?.cancel();
      const total = 2 * (w + h);
      const at = (x: number, y: number, way: number) => ({ transform: `translate(${x}px, ${y}px)`, offset: way / total });
      const duration = (total / SPEED) * 1000;
      run = el.animate([at(0, 0, 0), at(w, 0, w), at(w, h, w + h), at(0, h, 2 * w + h), at(0, 0, total)], { duration, iterations: Infinity });
      run.currentTime = progress * duration;
    };
    const resize = new ResizeObserver(start); // also fires once at the start
    resize.observe(box);
    return () => {
      resize.disconnect();
      run?.cancel();
    };
  }, []);

  return (
    <span ref={frame} aria-hidden className={cn("r-card pointer-events-none absolute -inset-[1.5px] -z-10 overflow-hidden motion-reduce:hidden", light)}>
      <span ref={beam} className="absolute -left-[130px] -top-[130px] size-[260px] bg-[radial-gradient(closest-side,currentColor_35%,transparent)] will-change-transform" />
      <span className="r-card absolute inset-[1.5px] bg-(--beam-card)" />
    </span>
  );
}
