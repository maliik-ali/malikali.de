import { cn } from "@/lib/utils";

/**
 * Text filled with a slowly moving gradient, after Magic UI "Aurora Text". Marks the key words of every page hero.
 * The colors are --aurora in globals.css: lime on dark, deep green on light.
 * One inline span instead of Magic UI's two, so long words can wrap and <Reveal> can still split the title into lines.
 * The padding keeps the last letter uncut when letters sit tight.
 */
export function AuroraText({ children, className, speed = 1.5 }: { children: React.ReactNode; className?: string; speed?: number }) {
  return (
    <span
      className={cn("-mr-[0.06em] bg-(image:--aurora) bg-[length:200%_auto] bg-clip-text box-decoration-clone pr-[0.06em] text-transparent motion-safe:animate-aurora", className)}
      style={{ animationDuration: `${10 / speed}s` }}
    >
      {children}
    </span>
  );
}
