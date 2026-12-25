import { cn } from "@/lib/utils";

/**
 * Magic UI's Border Beam: a light that runs around the edge of an r-card. Hidden for reduced motion.
 * The parent needs `relative`. `className` sets the colors of the light (default: lime, for dark cards).
 * `inside`: runs on a thin line inside the card, for a card on a background of the same color as the light.
 */
export function BorderBeam({ className, inside = false }: { className?: string; inside?: boolean }) {
  return (
    <span aria-hidden className={cn("r-card border-ring-mask pointer-events-none absolute overflow-hidden p-[2.5px]! motion-reduce:hidden", inside ? "inset-2.5 rounded-[24px]! bg-white/12 md:rounded-[34px]!" : "-inset-px")}>
      <span
        className={cn("absolute size-44 animate-border-beam bg-linear-to-l from-primary to-transparent", className)}
        style={{ offsetPath: "rect(0 auto auto 0 round 36px)" }}
      />
    </span>
  );
}
