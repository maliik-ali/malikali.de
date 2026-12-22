import { Link } from "@/components/site/lang";
import { ArrowUpRight } from "lucide-react";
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

/** Lime pill button with arrow ("Header Button" / "Visit Deutli"). */
export function LimeButton({ href, children, className, arrow = true }: LinkProps & { arrow?: boolean }) {
  return (
    <SmartLink
      href={href}
      className={cn(
        "t-btn group relative inline-flex h-12 items-center gap-1 overflow-hidden bg-primary px-8 text-primary-foreground transition-colors",
        className
      )}
    >
      <span className="relative z-10 transition-colors duration-300 group-hover:text-primary-hover-foreground">{children}</span>
      {arrow && (
        <ArrowUpRight className="relative z-10 size-6 transition-[transform,color] duration-300 group-hover:text-primary-hover-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45" strokeWidth={2} />
      )}
      <span aria-hidden className="absolute inset-0 -translate-x-full bg-primary-hover transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0" />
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
