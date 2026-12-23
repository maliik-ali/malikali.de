"use client";

import { useEffect, useRef } from "react";

const LINES = 80;
const STEPS = 90;

/** The wide lime ribbon from the hero of /offer: 80 bright strands flowing diagonally. For dark surfaces only. */
export function HeroRibbon({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let t = 2;
    let last = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < LINES; i++) {
        const k = i / LINES;
        const phase = k * 1.3;
        ctx.beginPath();
        for (let s = 0; s <= STEPS; s++) {
          const u = s / STEPS;
          const y =
            0.5 +
            Math.sin(u * 2.4 + t * 0.35 + phase) * 0.2 * Math.sin(u * Math.PI) +
            Math.sin(u * 5.1 - t * 0.22 + phase * 1.7) * 0.064 +
            (k - 0.5) * 0.42 * (0.35 + 0.65 * Math.cos(u * 3.1 + t * 0.18)) -
            (u - 0.5) * 0.34;
          ctx.lineTo((u * 1.2 - 0.1) * w, y * h);
        }
        ctx.strokeStyle = `rgba(201, 243, 29, ${0.3 * (0.25 + 0.75 * Math.sin(k * Math.PI))})`;
        ctx.stroke();
      }
    };

    const loop = (ms: number) => {
      // Same speed on every screen; the cap avoids a jump after the tab was in the background
      t += Math.min(last ? (ms - last) / 1000 : 0, 0.05) * 0.72;
      last = ms;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
