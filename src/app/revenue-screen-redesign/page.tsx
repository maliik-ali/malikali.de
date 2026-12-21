import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageBanner } from "@/components/site/page-banner";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { ModuleCalculator } from "@/components/products/module-calculator";

export const metadata: Metadata = {
  title: "Get More Paying Customers: SaaS screen redesign",
  description: "Fixed-price redesign of the SaaS screens that make you money: landing page, onboarding, pricing & checkout, cancel flow. 5–7 days, no sales calls.",
  robots: { index: false, follow: false }, // hidden until Ali launches it
};

const facts = [
  ["From €690", "per module, fixed"],
  ["5–7 days", "per module"],
  ["0 calls", "needed to start"],
  ["On time", "or your money back"],
];

const forYou = [
  "You run a live SaaS with real users and sign-ups",
  "Some screens clearly lose you money, but you don’t need a full redesign",
  "You have developers (in-house or agency) to build the designs",
];
const notForYou = [
  "You don’t have a product yet",
  "You want an ongoing designer for months (ask me about a retainer)",
];

const everyModule = [
  ["Figma designs", "Desktop and mobile, built on your current product and brand"],
  ["Clickable prototype", "Click through it, share it with your team and test it with users"],
  ["UX notes", "Why each change was made, tied to the problem it solves"],
  ["Developer handoff", "Specs, states and assets your team can build straight away"],
  ["Video walkthrough", "A 10-minute recorded walkthrough of the new screens"],
  ["1 revision round", "Change what doesn’t feel right, included in the price"],
];

const steps = [
  ["Choose & book", "Pick your modules below and book. You get an invoice and a short intake form."],
  ["Fill the form", "Your product link, a test login, your current numbers and what should improve. 10 minutes."],
  ["Get your designs", "Figma file, prototype and video walkthrough in 5–7 working days per module."],
  ["Review & ship", "One revision round, then hand it to your developers."],
];

const faq = [
  ["Do I need a call to start?", "No. Everything runs through the intake form and Figma comments. If you want a call, you can book one, but you don’t have to."],
  ["Do you build the screens too?", "No, this is design. Your developers get a clear handoff with specs, states and assets. I can review the build if you like."],
  ["What if I need more than one module?", "Pick several in the calculator. 2–3 modules get 10% off, all 4 results cost €3,490 instead of €4,460."],
  ["Which numbers should I share?", "Whatever you have: sign-ups, trial-to-paid, upgrade or churn rate. No analytics? No problem, I work from your product and a UX review."],
  ["What does “on time or money back” mean?", "If the designs aren’t delivered within the promised working days after your intake form is complete, you get a full refund."],
  ["Can you sign an NDA?", "Yes. Send it with the intake form."],
];

export default function RevenueScreenRedesignPage() {
  return (
    <>
      <PageBanner tag="Product 01 · For SaaS founders" lines={["More paying", "customers"]} className="md:pb-20">
        <Reveal delay={0.15}>
          <p className="t-lead mt-10 max-w-[900px]">
            Turn the visitors and trials you already have into paying customers. Pick the result you want, and I redesign the screens behind it in 5–7 days. Fixed price, no sales calls.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-12 grid grid-cols-2 gap-px border border-foreground/10 bg-foreground/10 md:grid-cols-4">
          {facts.map(([v, l]) => (
            <div key={v} className="bg-background p-6">
              <p className="font-display text-2xl font-bold text-accent md:text-3xl">{v}</p>
              <p className="mt-1 font-sans text-sm text-foreground/70">{l}</p>
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <a href="#calculator" className="t-btn inline-flex h-14 items-center bg-primary px-8 text-primary-foreground transition-colors hover:bg-primary-hover hover:text-primary-hover-foreground">Choose your result</a>
        </Reveal>
      </PageBanner>

      <section className="py-20 md:py-32">
        <div className="container-site grid gap-5 md:grid-cols-2">
          <Reveal className="bg-primary p-8 text-primary-foreground md:p-10">
            <h2 className="t-h3">This is for you if…</h2>
            <ul className="mt-6 space-y-3 font-sans text-base">
              {forYou.map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 size-4 shrink-0" strokeWidth={3} />{t}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="border border-foreground/10 bg-card p-8 md:p-10">
            <h2 className="t-h3 text-foreground">It’s not for you if…</h2>
            <ul className="mt-6 space-y-3 font-sans text-base text-foreground/70">
              {notForYou.map((t) => <li key={t} className="flex gap-3"><span aria-hidden className="text-[#ff6b5e]">✕</span>{t}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="calculator" className="scroll-mt-24 bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>Price calculator</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">Which result do you want first?</h2>
            <p className="t-body mt-4 max-w-[640px]">Each result is one module with its own screens and fixed price. Pick one or combine them.</p>
          </Reveal>
          <div className="mt-12 md:mt-16"><ModuleCalculator /></div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>Included in every module</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">What you get</h2>
          </Reveal>
          <div className="mt-12 grid gap-px border border-foreground/10 bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
            {everyModule.map(([t, d]) => (
              <Reveal key={t} className="bg-background p-8">
                <h3 className="font-display text-xl font-bold text-foreground">{t}</h3>
                <p className="t-body mt-2">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>How it works</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">Four steps. No meetings.</h2>
          </Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <Reveal key={t} delay={0.06 * i} className="border-t-2 border-accent pt-6">
                <p className="font-display text-5xl font-bold text-foreground/15">0{i + 1}</p>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{t}</h3>
                <p className="t-body mt-2">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container-site grid gap-5 lg:grid-cols-2">
          <Reveal className="border border-foreground/10 bg-card p-8 md:p-12">
            <SectionTag>Proof</SectionTag>
            <h2 className="t-h3 mt-6 text-foreground">EdTech platform with 1M+ users</h2>
            <p className="t-body mt-3">Cluttered pages, popups and confusing navigation made students leave. The redesign made content readable and opened a new premium revenue stream.</p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div><p className="font-display text-5xl font-bold text-accent">+15%</p><p className="font-sans text-sm text-foreground/70">conversion rate</p></div>
              <div><p className="font-display text-5xl font-bold text-accent">−30%</p><p className="font-sans text-sm text-foreground/70">bounce rate</p></div>
            </div>
            <Link href="/mtb" className="mt-8 inline-block font-sans font-semibold text-accent underline underline-offset-4">Read the case study</Link>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center bg-primary p-8 text-primary-foreground md:p-12">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">Guarantee</p>
            <h2 className="t-h3 mt-4">On time, or your money back.</h2>
            <p className="mt-4 font-sans text-base">If your designs aren’t delivered within the promised working days after your intake form is complete, you get a full refund. One revision round is always included.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-card py-20 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionTag>FAQ</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">Questions</h2>
          </Reveal>
          <div className="border-t border-foreground/10">
            {faq.map(([q, a]) => (
              <details key={q} className="group border-b border-foreground/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-semibold text-foreground md:text-xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="text-2xl text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="t-body pb-6 pr-10">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 text-center md:py-36">
        <div className="container-site">
          <Reveal>
            <h2 className="t-h2 mx-auto max-w-[900px] text-foreground">Fix the screens that cost you customers.</h2>
            <a href="#calculator" className="t-btn mt-10 inline-flex h-14 items-center bg-primary px-8 text-primary-foreground transition-colors hover:bg-primary-hover hover:text-primary-hover-foreground">Choose your result</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
