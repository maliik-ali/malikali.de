import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";

const included = [
  "UX/UI audit: where and why users drop off",
  "Up to 8 key screens redesigned, mobile + desktop",
  "Clickable prototype, tested with 5 real users",
  "Developer-ready handoff + 30 days build support",
];

/** One productized offer on the home page; details and buying live on /offer. */
export function HomeOffer() {
  return (
    <section id="service" className="relative overflow-hidden py-24 md:py-40">
      <div aria-hidden className="glow -right-[75px] top-1/2 size-[150px]" />
      <div className="container-site">
        <Reveal>
          <SectionTag>Service</SectionTag>
          <h2 className="t-h2 mt-4 max-w-[1000px] text-foreground">One clear offer. Fixed scope, fixed price.</h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 md:mt-20">
          <div className="grid gap-px overflow-hidden border border-foreground/10 bg-foreground/10 lg:grid-cols-[1.4fr_1fr]">
            <div className="bg-card p-8 md:p-12">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">For B2B SaaS with paying users</p>
              <h3 className="t-h3 mt-4 text-foreground">Conversion Redesign Sprint</h3>
              <p className="t-body mt-4 max-w-[560px]">
                Turn more trials into paying customers. I find where users drop off, redesign the screens that drive revenue and test them with real users, in 14 days.
              </p>
              <ul className="mt-8 space-y-4">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 font-sans text-base text-foreground md:text-lg">
                    <Check className="mt-1 size-5 shrink-0 text-accent" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-10 bg-primary p-8 text-primary-foreground md:p-12">
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">Fixed price</p>
                <p className="mt-4 font-display text-[clamp(56px,6vw,88px)] font-bold leading-none">€4,900</p>
                <p className="mt-4 font-sans text-base">14 days · 100% money-back guarantee · 3 slots a month</p>
                <p className="mt-6 border-t border-black/15 pt-6 font-sans text-base">
                  Not ready for a sprint? Start with the <strong>UX/UI Audit for €1,290</strong> (5 days). The fee is credited if you book the sprint within 30 days.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <Link
                  href="/offer"
                  className="t-btn group inline-flex h-14 items-center justify-center gap-1 bg-ink px-8 text-white transition-colors hover:bg-black"
                >
                  See the offer
                  <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:rotate-45" strokeWidth={2} />
                </Link>
                <Link href="/offer#contact" className="text-center font-sans text-base font-semibold underline underline-offset-4">
                  Or get a free conversion leak audit
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="t-body mt-8">
            Need a new product or an MVP instead?{" "}
            <Link href="/contact" className="font-semibold text-foreground underline underline-offset-4">Full product design and MVPs on request.</Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
