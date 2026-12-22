import { Link } from "@/components/site/lang";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Magnetic } from "./motion-bits";
import { cn } from "@/lib/utils";

type LinkProps = { href: string; children: React.ReactNode; className?: string };

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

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

/**
 * Pill button with an arrow in a small circle. On hover the circle grows into a lime fill
 * and the arrow turns to point up-right. Dark theme: white pill, light theme: black pill.
 */
export function PillButton({ href, children, className }: LinkProps) {
  return (
    <SmartLink
      href={href}
      className={cn("t-btn group/pill relative inline-flex h-12 items-center justify-between gap-3 overflow-hidden rounded-full bg-foreground pl-6 pr-1.5 text-background transition-colors duration-100 hover:bg-primary hover:delay-300 focus-visible:bg-primary focus-visible:delay-300", className)}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1.5 right-1.5 w-9 rounded-full bg-background transition-[inset,width,background-color]",
          "group-hover/pill:inset-y-0 group-hover/pill:right-0 group-hover/pill:w-full group-hover/pill:bg-primary",
          "group-focus-visible/pill:inset-y-0 group-focus-visible/pill:right-0 group-focus-visible/pill:w-full group-focus-visible/pill:bg-primary",
          FLOOD
        )}
      />
      <span className={cn("relative transition-colors group-hover/pill:text-primary-foreground group-focus-visible/pill:text-primary-foreground", FLOOD)}>{children}</span>
      <span
        aria-hidden
        className={cn(
          "relative grid size-9 shrink-0 place-items-center text-foreground transition-[rotate,color]",
          "group-hover/pill:-rotate-45 group-hover/pill:text-primary-foreground group-focus-visible/pill:-rotate-45 group-focus-visible/pill:text-primary-foreground",
          FLOOD
        )}
      >
        <ArrowRight className="size-[18px]" strokeWidth={2.25} />
      </span>
    </SmartLink>
  );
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
