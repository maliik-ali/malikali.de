"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Animated lime "ribbon" of fine lines (Framer "Ribbon Animation"), drawn on canvas. */
export function Ribbon({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const LINES = 64;
    const draw = (t: number) => {
      // Line colour follows the theme of the section it sits in (lime on dark, olive on light)
      const rgb = getComputedStyle(canvas).getPropertyValue("--ribbon").trim().replace(/\s+/g, ", ") || "201, 243, 29";
      ctx.clearRect(0, 0, w, h);
      const mid = h * 0.42;
      const amp = Math.min(h * 0.22, 160);
      for (let i = 0; i < LINES; i++) {
        const k = i / (LINES - 1);
        ctx.beginPath();
        for (let x = 0; x < w + 8; x += 8) {
          const u = x / w;
          const twist = Math.sin(u * Math.PI * 1.15 + t * 0.35 + k * 1.4);
          const y =
            mid +
            Math.sin(u * Math.PI * 1.6 - 0.9 + t * 0.25) * amp +
            (k - 0.5) * 120 * twist +
            Math.sin(u * 9 + t * 0.6 + k * 3) * 4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const edge = 1 - Math.abs(k - 0.5) * 1.6;
        ctx.strokeStyle = `rgba(${rgb}, ${0.08 + 0.22 * Math.max(edge, 0)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    };

    const loop = (ms: number) => {
      if (visible) draw(ms / 1000);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 size-full", className)} />;
}
