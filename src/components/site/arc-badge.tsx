import { Link } from "@/components/site/lang";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getT } from "@/lib/i18n-server";

/** Rotating text badge that links to the products section. */
export async function ArcBadge({
  href = "/#products",
  text,
  label,
  className,
}: {
  href?: string;
  text?: string;
  label?: string;
  className?: string;
}) {
  const t = await getT();
  text ??= t("See products · Pick your result · ", "Produkte ansehen · Ergebnis wählen · ");
  label ??= t("See products", "Produkte ansehen");
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn("group relative grid size-[140px] shrink-0 place-items-center rounded-full bg-card md:size-[172px]", className)}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-[6%] animate-[spin_14s_linear_infinite] overflow-visible" aria-hidden>
        <path id="arc-path" d="M 0 50 A 50 50 0 1 1 100 50 A 50 50 0 1 1 0 50" fill="none" />
        <text className="fill-soft font-display text-[10.5px] font-bold uppercase">
          {/* textLength spreads the letters over the whole circle, so there is no gap where the text meets itself */}
          <textPath href="#arc-path" startOffset="0" textLength="306" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      {/* Lime circle; on hover it grows, turns dark, and the arrow flies out top-right while a new one comes in from bottom-left */}
      <span className="relative grid size-[70px] place-items-center overflow-hidden rounded-full bg-primary text-primary-foreground transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 group-hover:bg-ink group-hover:text-primary group-focus-visible:scale-110 md:size-[93px]">
        <ArrowUpRight
          className="size-9 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-[150%] group-hover:-translate-y-[150%] md:size-11"
          strokeWidth={1.8}
        />
        <ArrowUpRight
          aria-hidden
          className="absolute size-9 -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 md:size-11"
          strokeWidth={1.8}
        />
      </span>
    </Link>
  );
}
