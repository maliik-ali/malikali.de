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
      <span className="grid size-[70px] place-items-center rounded-full text-foreground transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground md:size-[93px]">
        <ArrowUpRight className="w-10 md:w-[52px]" strokeWidth={1.5} />
      </span>
    </Link>
  );
}
