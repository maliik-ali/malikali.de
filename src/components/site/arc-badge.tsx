import { WebflowMark } from "./icons";
import { cn } from "@/lib/utils";

/** Rotating "VIEW PORTFOLIO IN WEBFLOW" badge. */
export function ArcBadge({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View portfolio in Webflow"
      className={cn("group relative grid size-[140px] shrink-0 place-items-center rounded-full bg-card md:size-[172px]", className)}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-[6%] animate-[spin_14s_linear_infinite] overflow-visible" aria-hidden>
        <path id="arc-path" d="M 0 50 A 50 50 0 1 1 100 50 A 50 50 0 1 1 0 50" fill="none" />
        <text className="fill-soft font-display text-[10.5px] font-bold uppercase">
          {/* textLength spreads the letters over the whole circle, so there is no gap where the text meets itself */}
          <textPath href="#arc-path" startOffset="0" textLength="306" lengthAdjust="spacing">
            View portfolio in webflow 
          </textPath>
        </text>
      </svg>
      <span className="grid size-[70px] place-items-center rounded-full transition-colors duration-300 group-hover:bg-primary md:size-[93px]">
        <WebflowMark className="w-10 transition-[filter] group-hover:invert md:w-[52px]" />
      </span>
    </a>
  );
}
