"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * After Magic UI's Number Ticker: a figure such as "+30%" springs up from zero when it comes into view.
 * With `shadow` it also gets the moving striped shadow of Magic UI's Line Shadow Text.
 * It plays again when `active` turns on, e.g. when its tab opens. The final figure is in the HTML from the start.
 */
export function NumberTicker({ value, active = true, delay = 0, shadow, className }: { value: string; active?: boolean; delay?: number; shadow?: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: "0px 0px -60px" });
  const [, before = "", digits = "", after = ""] = value.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/) ?? [];
  const decimals = digits.split(/[.,]/)[1]?.length ?? 0;
  const target = useMotionValue(0);
  const spring = useSpring(target, { damping: 42, stiffness: 120 });

  useEffect(() => {
    if (still || !seen || !active || !digits) return;
    const write = (n: number) => {
      if (!text.current) return;
      const now = before + (digits.includes(",") ? n.toFixed(decimals).replace(".", ",") : n.toFixed(decimals)) + after;
      text.current.textContent = now;
      text.current.dataset.text = now; // the shadow draws this copy
    };
    target.jump(0);
    spring.jump(0);
    write(0);
    const off = spring.on("change", write);
    const timer = setTimeout(() => target.set(Number(digits.replace(",", "."))), delay * 1000);
    return () => {
      clearTimeout(timer);
      off();
      write(Number(digits.replace(",", ".")));
    };
  }, [active, after, before, decimals, delay, digits, seen, spring, still, target]);

  // The invisible copy keeps the width, so nothing beside the figure moves while it counts
  return (
    <span ref={ref} className={cn("inline-grid", className)}>
      <span className="invisible col-start-1 row-start-1" aria-hidden>{value}</span>
      <span ref={text} data-text={value} className={cn("col-start-1 row-start-1", shadow && "line-shadow")}>{value}</span>
    </span>
  );
}
