import { CircleButton } from "@/components/site/buttons";
import { Rings, StarBurst } from "@/components/site/icons";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { heroVideo } from "@/content/site";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-20 md:min-h-[1190px] md:pt-[246px] md:pb-40">
      {/* Background video, lime tint, readability scrim, bottom fade */}
      <div aria-hidden className="absolute inset-0 -z-10 isolate bg-background">
        <video src={heroVideo} autoPlay muted loop playsInline preload="metadata" className="size-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-primary opacity-90 mix-blend-color" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,13,0.82)_0%,rgba(13,13,13,0.5)_50%,rgba(13,13,13,0.15)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[260px] bg-gradient-to-b from-transparent to-background" />
      </div>
      <div aria-hidden className="glow -left-20 top-[325px] -z-10 size-40" />

      <div className="container-site">
        <Reveal>
          <SectionTag>Hey There! I&apos;m Malik</SectionTag>
          <h1 className="t-giant mt-4 text-white">
            <span className="flex items-center gap-6">
              Your design
              <StarBurst className="hidden size-[80px] shrink-0 animate-[spin_18s_linear_infinite] sm:block md:size-[113px]" />
            </span>
            <span className="flex items-center gap-4 md:gap-5">
              <Rings className="hidden h-[64px] w-[290px] shrink-0 sm:block md:h-[82px] md:w-[372px]" />
              Partner
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="t-lead mt-10 max-w-[1126px]">
            I redesign B2B SaaS products so more trials turn into paying customers. A fixed-price sprint: 14 days, tested with real users, developer-ready, money-back guarantee.
          </p>
        </Reveal>
        <Reveal delay={0.25} className="mt-14 flex flex-wrap items-center gap-6">
          <CircleButton href="/offer">See offer</CircleButton>
          <CircleButton href="/contact">Let’s talk</CircleButton>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-10 font-sans text-base text-white/70">
            <strong className="text-white">132+</strong> products designed · <strong className="text-white">1M+</strong> users reached · <strong className="text-white">10+ years</strong> senior product design
          </p>
        </Reveal>
      </div>
    </section>
  );
}
