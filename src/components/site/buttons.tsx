import { Link } from "@/components/site/lang";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Magnetic } from "./motion-bits";
import { cn } from "@/lib/utils";

type LinkProps = { href: string; children: React.ReactNode; className?: string; onClick?: () => void };

const isExternal = (href: string) => /^(https?:|mailto:|#)/.test(href);

function SmartLink({ href, className, children, ...rest }: LinkProps & { "aria-label"?: string }) {
  if (isExternal(href))
    return (
      <a href={href} className={className} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

const FLOOD = "duration-[400ms] ease-[cubic-bezier(.23,1,.32,1)]";

const PILL = {
  /** White pill in the dark theme, black pill in the light theme; fills lime. */
  default: {
    pill: "bg-foreground text-background hover:bg-primary focus-visible:bg-primary",
    dot: "bg-background group-hover/pill:bg-primary group-focus-visible/pill:bg-primary",
    arrow: "text-foreground",
    active: "group-hover/pill:text-primary-foreground group-focus-visible/pill:text-primary-foreground",
  },
  /** Black pill for lime panels; fills white. */
  ink: {
    pill: "bg-ink text-white hover:bg-white focus-visible:bg-white",
    dot: "bg-white",
    arrow: "text-ink",
    active: "group-hover/pill:text-ink group-focus-visible/pill:text-ink",
  },
  /** Quiet second choice; fills lime. */
  outline: {
    pill: "inset-ring inset-ring-foreground/25 text-foreground hover:bg-primary focus-visible:bg-primary",
    dot: "bg-foreground group-hover/pill:bg-primary group-focus-visible/pill:bg-primary",
    arrow: "text-background",
    active: "group-hover/pill:text-primary-foreground group-focus-visible/pill:text-primary-foreground",
  },
};

/**
 * Pill button with an arrow in a small circle. On hover the circle grows into the button's fill
 * and the arrow turns to point up-right.
 */
export function PillButton({
  href,
  children,
  className,
  tone = "default",
  size = "md",
  disabled = false,
  onClick,
}: LinkProps & { tone?: keyof typeof PILL; size?: "md" | "lg"; disabled?: boolean }) {
  const c = PILL[tone];
  const lg = size === "lg";
  const cls = cn(
    "t-btn group/pill relative inline-flex items-center justify-between gap-3 overflow-hidden rounded-full pr-1.5 transition-colors duration-100 hover:delay-300 focus-visible:delay-300",
    lg ? "h-14 pl-7" : "h-12 pl-6",
    c.pill,
    disabled && "pointer-events-none opacity-40",
    className
  );
  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1.5 right-1.5 rounded-full transition-[inset,width,background-color]",
          "group-hover/pill:inset-y-0 group-hover/pill:right-0 group-hover/pill:w-full",
          "group-focus-visible/pill:inset-y-0 group-focus-visible/pill:right-0 group-focus-visible/pill:w-full",
          lg ? "w-11" : "w-9",
          c.dot,
          FLOOD
        )}
      />
      <span className={cn("relative transition-colors", c.active, FLOOD)}>{children}</span>
      <span
        aria-hidden
        className={cn(
          "relative grid shrink-0 place-items-center transition-[rotate,color] group-hover/pill:-rotate-45 group-focus-visible/pill:-rotate-45",
          lg ? "size-11" : "size-9",
          c.arrow,
          c.active,
          FLOOD
        )}
      >
        <ArrowRight className={lg ? "size-5" : "size-[18px]"} strokeWidth={2.25} />
      </span>
    </>
  );
  if (disabled) return <a aria-disabled className={cls}>{inner}</a>;
  return <SmartLink href={href} className={cls} onClick={onClick}>{inner}</SmartLink>;
}

/** 150px outlined circle with a lime dot that floods the circle on hover ("Default - Outline"). */
export function CircleButton({ href, children, className }: LinkProps) {
  return (
    <Magnetic className={cn("size-[130px] shrink-0 md:size-[150px]", className)}>
      <SmartLink href={href} className="group relative grid size-full place-items-center rounded-full border border-foreground/20">
        <span
          aria-hidden
          className="absolute bottom-0 left-0 size-10 rounded-full bg-primary transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:size-full"
        />
        <span className="t-btn relative z-10 flex items-center gap-1 text-foreground transition-colors duration-300 group-hover:text-primary-foreground">
          {children}
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={2} />
        </span>
      </SmartLink>
    </Magnetic>
  );
}

export { SmartLink };
