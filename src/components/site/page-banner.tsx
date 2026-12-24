import { AuroraText } from "./aurora-text";
import { Rings } from "./icons";
import { Ribbon } from "./ribbon";
import { Reveal } from "./reveal";
import { SectionTag } from "./section-tag";
import { cn } from "@/lib/utils";

/**
 * Inner-page hero: tag, giant two-line uppercase title with the ring shape
 * in front of the second line, lime ribbon animation behind.
 */
export function PageBanner({
  tag,
  lines,
  aside,
  children,
  className,
}: {
  tag: string;
  lines: [string, string?];
  aside?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden pt-16 pb-16 md:pt-[150px] md:pb-0", className)}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_20%_10%,rgba(255,255,255,0.05),transparent_70%)]" />
      <Ribbon className="-z-10 opacity-90" />
      <div aria-hidden className="glow -left-[70px] top-[400px] -z-10 size-[192px]" />
      <div className="container-site">
        <div className="flex items-start justify-between gap-8">
          <Reveal className="min-w-0 flex-1">
            <SectionTag>{tag}</SectionTag>
            <h1 className="t-giant mt-4 text-foreground">
              <span className="line-mask">
                <span data-line className="block">{lines[0]}</span>
              </span>
              {lines[1] && (
                <span className="line-mask">
                  <span data-line className="flex items-center gap-4 md:gap-5">
                    <Rings className="hidden h-[73px] w-[332px] shrink-0 sm:block md:h-[86px] md:w-[392px]" />
                    <AuroraText>{lines[1]}</AuroraText>
                  </span>
                </span>
              )}
            </h1>
          </Reveal>
          {aside && <div className="hidden lg:block">{aside}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}
