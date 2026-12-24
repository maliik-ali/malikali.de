import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

/**
 * Section with big round top corners that slides over the one before it.
 * Backgrounds: black, white and light grey, plus lime once per page, between two black sections. The tone is fixed, so dark and light take turns in both site themes.
 */
export function Sheet({ tone, id, className, children }: { tone: "dark" | "white" | "grey" | "lime"; id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      data-theme={tone === "dark" ? "dark" : "light"}
      className={cn(
        "relative -mt-8 rounded-t-[32px] bg-background pb-28 pt-20 text-foreground md:-mt-12 md:rounded-t-[48px] md:pb-44 md:pt-32",
        tone === "grey" && "paper",
        tone === "white" && "plain",
        tone === "lime" && "bg-primary",
        className
      )}
    >
      {children}
    </section>
  );
}

/** Centered section head: label with a green dot, two-tone title, one line of text. */
export function Head({ label, title, tone, children }: { label: string; title: string; tone?: string; children?: React.ReactNode }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-[940px] text-center md:mb-20">
      <p className="t-label flex items-center justify-center gap-2.5 text-foreground/70">
        <span aria-hidden className="size-2 rounded-full bg-(--dot)" />
        {label}
      </p>
      <h2 className="t-h2 mt-5 text-balance text-foreground">
        {title}
        {tone && <> <span className="inline-block text-foreground/50">{tone}</span></>}
      </h2>
      {children && <p className="t-lead mx-auto mt-6 max-w-[620px] text-pretty text-foreground/70">{children}</p>}
    </Reveal>
  );
}

/** Endless row. The content is repeated so it also fills very wide screens. */
export function Marquee({ children, className, seconds = 60, reverse }: { children: React.ReactNode; className?: string; seconds?: number; reverse?: boolean }) {
  const half = (
    <div className="flex shrink-0">
      {[0, 1].map((i) => <div key={i} className="flex shrink-0">{children}</div>)}
    </div>
  );
  return (
    <div aria-hidden className={cn("overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]", className)}>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]" style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : undefined }}>
        {half}
        {half}
      </div>
    </div>
  );
}
