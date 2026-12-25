"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Head, Sheet } from "@/components/products/redesign/sheet";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

const findings = [
  {
    title: "The yearly saving is hidden",
    tags: ["High impact", "Low effort"],
    problem: "The yearly switch is grey and off, so most visitors never see that they can save money.",
    fix: "Turn yearly on by default and write “Save 20%” next to it.",
  },
  {
    title: "Three buttons that look the same",
    tags: ["High impact", "Low effort"],
    problem: "No plan stands out. Visitors compare features and leave to think about it.",
    fix: "Mark the plan that fits most customers and give it the only filled button.",
  },
  {
    title: "Small text is too light to read",
    tags: ["Medium impact", "Low effort"],
    problem: "The grey text has a contrast of 2.5 : 1. The accessibility standard WCAG asks for at least 4.5 : 1.",
    fix: "Use a darker grey, for example #595959, for all text below the plans.",
  },
];

const STEP = 5000;
const STEP_AFTER_CLICK = 12000;

/** What a client gets, on an invented pricing page: numbered pins on the screen, and the finding behind each one. */
export function SampleFindings() {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(0);
  const [picked, setPicked] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!inView || reduced || held) return;
    const timer = setTimeout(() => {
      setPicked(false);
      setOpen((i) => (i + 1) % findings.length);
    }, picked ? STEP_AFTER_CLICK : STEP);
    return () => clearTimeout(timer);
  }, [inView, reduced, held, open, picked]);

  const pick = (i: number) => {
    setPicked(true);
    setOpen(i);
  };
  const pin = (i: number, className: string) => (
    <button
      type="button"
      onClick={() => pick(i)}
      aria-label={`Finding ${i + 1}: ${findings[i].title}`}
      aria-pressed={open === i}
      className={cn("absolute z-10 grid size-11 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ink", className)}
    >
      <span className={cn("grid place-items-center rounded-full font-display text-sm font-semibold transition-all duration-300", open === i ? "size-9 bg-primary text-ink shadow-[0_0_0_6px_rgb(201_243_29/0.35)]" : "size-7 bg-ink text-white")}>{i + 1}</span>
    </button>
  );
  const spot = (i: number) => cn("transition-shadow duration-300", open === i && "shadow-[0_0_0_3px_#c9f31d]");

  return (
    <Sheet tone="grey" id="sample">
      <div className="container-site">
        <Head label="Sample finding" title="This is what you get," tone="on your own screens.">
          Every problem is marked on the exact spot, with the reason and a fix your team can build.
        </Head>
        <Reveal>
          <div
            ref={root}
            onFocus={(e) => setHeld(e.target.matches(":focus-visible"))}
            onBlur={() => setHeld(false)}
            className="grid gap-3.5 lg:grid-cols-[7fr_5fr]"
          >
            {/* the invented screen */}
            <div className="r-card flex flex-col overflow-hidden bg-card">
              <div className="flex items-center gap-2 border-b border-ink/8 px-5 py-4 font-sans text-sm text-ink/65">
                {[0, 1, 2].map((i) => <span key={i} aria-hidden className="size-2.5 rounded-full bg-ink/15" />)}
                <span className="ml-3 truncate">yoursaas.com/pricing</span>
                <span className="ml-auto rounded-full bg-ink/8 px-3 py-1 text-xs font-semibold text-ink/70">Example</span>
              </div>
              <div className="flex flex-1 flex-col justify-center px-4 py-10 text-ink sm:px-8 md:py-12">
                <p aria-hidden className="t-h4 text-center">Simple pricing for every team</p>
                <div className="relative mx-auto mt-5 w-fit">
                  <div aria-hidden className={cn("flex items-center gap-2.5 rounded-full px-3 py-2 font-sans text-sm text-ink/65", spot(0))}>
                    Monthly <span className="flex h-5 w-9 items-center rounded-full bg-ink/15 p-0.5"><span className="size-4 rounded-full bg-white" /></span> Yearly
                  </div>
                  {pin(0, "-right-9 -top-6")}
                </div>
                <div className="relative mt-6">
                  <div aria-hidden className="grid grid-cols-3 gap-2 sm:gap-3.5">
                    {[["Basic", "€19"], ["Team", "€49"], ["Business", "€99"]].map(([name, price]) => (
                      <div key={name} className="rounded-[14px] p-3 inset-ring inset-ring-ink/12 sm:p-5">
                        <p className="font-sans text-sm text-ink/70">{name}</p>
                        <p className="t-h4 mt-1">{price}</p>
                        <div className="mt-4 grid gap-2">{["w-full", "w-4/5", "w-3/5"].map((w) => <span key={w} className={cn("h-1.5 rounded-full bg-ink/12", w)} />)}</div>
                        <p className={cn("mt-5 rounded-full bg-ink/10 py-2 text-center font-sans text-xs font-semibold sm:text-sm", spot(1))}>Choose</p>
                      </div>
                    ))}
                  </div>
                  {pin(1, "-bottom-3 left-1/2 ml-6 sm:ml-10")}
                </div>
                <div className="relative mx-auto mt-9 w-fit">
                  <p aria-hidden className={cn("rounded-full px-3 py-1.5 text-center font-sans text-sm text-[#a3a3a3]", spot(2))}>Cancel anytime. Prices per month.</p>
                  {pin(2, "-right-7 -top-6")}
                </div>
              </div>
            </div>

            {/* the finding; all three share one grid cell, so the height never changes */}
            <div className="r-card flex flex-col bg-ink p-7 text-white md:p-10">
              <div className="grid flex-1">
                {findings.map((f, i) => (
                  <article key={f.title} inert={open !== i} className={cn("col-start-1 row-start-1 flex flex-col transition-[opacity,translate] duration-500", open === i ? "opacity-100" : "translate-y-3 opacity-0")}>
                    <p className="flex flex-wrap items-center gap-2 font-sans text-sm font-semibold">
                      <span className="mr-1 grid size-9 place-items-center rounded-full bg-primary font-display text-ink">{i + 1}</span>
                      {f.tags.map((tag) => <span key={tag} className="rounded-full px-3 py-1.5 text-white/85 inset-ring inset-ring-white/20">{tag}</span>)}
                    </p>
                    <h3 className="t-h3 mt-6 text-balance">{f.title}</h3>
                    <dl className="mt-6 grid gap-5 border-t border-white/15 pt-6 font-sans text-base leading-relaxed">
                      <div><dt className="text-sm text-white/60">Problem</dt><dd className="mt-1 text-white/85">{f.problem}</dd></div>
                      <div><dt className="text-sm font-semibold text-primary">Fix</dt><dd className="mt-1">{f.fix}</dd></div>
                    </dl>
                  </article>
                ))}
              </div>
              <p className="mt-8 border-t border-white/15 pt-6 font-sans text-base text-white/65">Your list is sorted by impact and effort, so your team knows what to ship first.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}
