import { ThinStar } from "@/components/site/icons";
import { ScrollBoost } from "@/components/site/motion-bits";
import { SectionTag } from "@/components/site/section-tag";
import { coreFocus } from "@/content/site";
import { getT } from "@/lib/i18n-server";

/** "My core focus" giant word marquee. */
export async function CoreFocus({ withTag = true }: { withTag?: boolean }) {
  const t = await getT();
  const label = t("My core SaaS focus", "Mein SaaS-Fokus");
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
    <section aria-label={label} className={withTag ? "overflow-hidden pb-16 md:pb-24" : "overflow-hidden"}>
      {withTag && <SectionTag center>{label}</SectionTag>}
      <ul className="sr-only">
        {coreFocus.map((w) => <li key={w}>{w}</li>)}
      </ul>
      <div aria-hidden className="[mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
        <ScrollBoost className="flex w-max animate-[marquee_40s_linear_infinite]">
          {row}
          {row}
        </ScrollBoost>
      </div>
    </section>
  );
}
