import { StarBurst, ZMark } from "@/components/site/icons";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { awardIcon, awards } from "@/content/site";
import { getT } from "@/lib/i18n-server";

export async function Awards() {
  const t = await getT();
  return (
    <section className="relative overflow-hidden bg-card py-24 md:py-40">
      <StarBurst className="absolute left-[2%] top-[290px] hidden size-[117px] animate-[spin_24s_linear_infinite] md:block" />
      <ZMark className="absolute bottom-[10%] right-[2.5%] hidden size-[134px] md:block" />
      <div className="container-site">
        <Reveal className="md:px-10">
          <SectionTag>{t("Excellency Awards", "Auszeichnungen")}</SectionTag>
          <h2 className="t-h2 mt-4 text-foreground">{t("Awards & Recognitions", "Preise & Anerkennungen")}</h2>
        </Reveal>
        <ul className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-x-6 md:gap-y-10">
          {awards(t).map((a, i) => (
            <li key={a.title}>
              <Reveal delay={i * 0.06} className="flex h-full items-center gap-6 border-foreground/10 md:gap-8 md:border-r md:pr-8">
                <span aria-hidden className="w-[72px] shrink-0 font-display text-[64px] font-bold leading-none text-muted [writing-mode:vertical-rl] rotate-180">
                  {a.year}
                </span>
                <div>
                  <span className="grid size-[88px] place-items-center rounded-full bg-muted/20 light:bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={awardIcon} alt="" width={56} height={56} loading="lazy" className="size-14 light:hidden" />
                    {/* light mode: same icon shape, painted lime */}
                    <span
                      aria-hidden
                      className="hidden size-14 bg-primary light:block"
                      style={{ mask: `url(${awardIcon}) center / contain no-repeat`, WebkitMask: `url(${awardIcon}) center / contain no-repeat` }}
                    />
                  </span>
                  <h3 className="t-h4 mt-2 text-foreground">
                    <span className="sr-only">{a.year}: </span>
                    {a.title}
                  </h3>
                  <p className="t-body mt-2 max-w-[413px]">{a.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
