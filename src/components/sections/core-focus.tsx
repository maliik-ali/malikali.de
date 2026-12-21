import { ThinStar } from "@/components/site/icons";
import { SectionTag } from "@/components/site/section-tag";
import { coreFocus } from "@/content/site";

/** "My core focus" giant word marquee. */
export function CoreFocus({ withTag = true }: { withTag?: boolean }) {
  const words = [...coreFocus].reverse(); // Design · Research · Strategy
  const row = (
    <div className="flex shrink-0 items-center">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-6 pr-6 md:gap-6 md:pr-6">
          <span className="font-display text-[clamp(64px,8vw,115px)] font-semibold leading-[1.7] text-foreground">{w}</span>
          <ThinStar className="size-10 md:size-[58px]" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="My core SaaS focus" className={withTag ? "overflow-hidden pb-16 md:pb-24" : "overflow-hidden"}>
      {withTag && <SectionTag center>My core SaaS focus</SectionTag>}
      <ul className="sr-only">
        {coreFocus.map((w) => <li key={w}>{w}</li>)}
      </ul>
      <div aria-hidden className="[mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
        <div className="flex w-max animate-[marquee_40s_linear_infinite]">
          {row}
          {row}
        </div>
      </div>
    </section>
  );
}
