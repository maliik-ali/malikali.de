import { cn } from "@/lib/utils";

/** Framer "Default" tag: label followed by a hairline (e.g. "About Me ———"). */
export function SectionTag({ children, className, center }: { children: React.ReactNode; className?: string; center?: boolean }) {
  return (
    <p className={cn("t-h4 flex items-center gap-4 text-foreground", center && "justify-center", className)}>
      {center && <span aria-hidden data-hairline className="h-px w-16 bg-foreground/20 md:w-24" />}
      <span>{children}</span>
      <span aria-hidden data-hairline className="h-px w-16 bg-foreground/20 md:w-24" />
    </p>
  );
}
