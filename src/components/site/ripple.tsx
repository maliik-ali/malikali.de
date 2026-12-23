import { cn } from "@/lib/utils";

/** Soft circles that breathe behind centered content, after Magic UI "Ripple" (same props plus the gap between circles). */
export function Ripple({ mainCircleSize = 210, mainCircleOpacity = 0.24, numCircles = 8, gap = 70, className }: { mainCircleSize?: number; mainCircleOpacity?: number; numCircles?: number; gap?: number; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 select-none overflow-hidden [mask-image:linear-gradient(to_bottom,#000_45%,transparent)]", className)}>
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * gap;
        return (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/60 bg-foreground/12 motion-safe:animate-ripple"
            style={{ width: size, height: size, opacity: Math.max(mainCircleOpacity * (1 - i / numCircles), 0), animationDelay: `${i * 0.15}s` }}
          />
        );
      })}
    </div>
  );
}
