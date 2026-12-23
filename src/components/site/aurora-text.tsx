import { cn } from "@/lib/utils";

/** Lime family, so the aurora stays on brand. */
const LIME_AURORA = ["#c9f31d", "#f6ffc2", "#4fe39a", "#9bea12"];

/**
 * Text filled with a slowly moving gradient, after Magic UI "Aurora Text" (same props).
 * One inline span instead of Magic UI's two, so long words can wrap and <Reveal> can still split the title into lines.
 * The padding keeps the last letter uncut when letters sit tight.
 */
export function AuroraText({ children, className, colors = LIME_AURORA, speed = 1 }: { children: React.ReactNode; className?: string; colors?: string[]; speed?: number }) {
  return (
    <span
      className={cn("-mr-[0.06em] bg-[length:200%_auto] bg-clip-text box-decoration-clone pr-[0.06em] text-transparent motion-safe:animate-aurora", className)}
      style={{ backgroundImage: `linear-gradient(135deg, ${colors.join(", ")}, ${colors[0]})`, animationDuration: `${10 / speed}s` }}
    >
      {children}
    </span>
  );
}
