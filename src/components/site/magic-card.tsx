"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Not on any page right now: Ali will say where to use it.
 * Card after Magic UI's Magic Card and Border Beam: a lime light follows the mouse
 * on the surface and the border, and a thin beam runs slowly around the edge.
 */
export function MagicCard({ children, className, beamDelay = 0 }: { children: React.ReactNode; className?: string; beamDelay?: number }) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - box.left}px`);
    el.style.setProperty("--my", `${e.clientY - box.top}px`);
  };
  const layer = "r-card pointer-events-none absolute inset-0";
  const light = "opacity-0 transition-opacity duration-500 group-hover/card:opacity-100";
  return (
    <article ref={ref} onPointerMove={onMove} className={cn("r-card group/card relative isolate bg-card", className)}>
      <span aria-hidden className={cn(layer, "-z-10 inset-ring inset-ring-foreground/12")} />
      <span aria-hidden className={cn(layer, light, "-z-10 bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,0%),rgb(201_243_29/0.1),transparent)]")} />
      <span aria-hidden className={cn(layer, light, "border-ring-mask bg-[radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,0%),var(--primary),transparent)]")} />
      <span aria-hidden className={cn(layer, "border-ring-mask overflow-hidden motion-reduce:hidden")}>
        <span
          className="absolute size-32 animate-border-beam bg-linear-to-l from-primary to-transparent"
          style={{ offsetPath: "rect(0 auto auto 0 round 36px)", animationDelay: `${beamDelay}s` }}
        />
      </span>
      {children}
    </article>
  );
}
