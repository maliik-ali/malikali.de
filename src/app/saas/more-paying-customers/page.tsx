import type { Metadata } from "next";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { ModuleCalculator } from "@/components/products/module-calculator";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { BuyCta, Placeholder, ReviewWall, reviews, TrustBar } from "@/components/saas/bits";
import { ALL_FOUR_PRICE, modules, QUICK_WINS } from "@/content/offers";

export const metadata: Metadata = {
  title: "Get More Paying Customers: SaaS screen redesign in 5 days",
  description: "Turn more trials into paying customers. New landing, onboarding, pricing or cancel screens in 5–7 days. Fixed price, no sales calls, on time or money back.",
  robots: { index: false, follow: false }, // preview until Ali launches it
};

const BUY = "#checkout";
const eur = (n: number) => `€${n.toLocaleString("en-US")}`;
const fullPrice = modules.reduce((a, m) => a + m.price, 0);

const pains = [
  ["Trials sign up, poke around, and leave", "They never reach the moment where your product clicks, so the trial ends without a payment."],
  ["Your pricing page gets visits, not upgrades", "Plans are hard to compare and the next step isn’t clear, so people wait for a sales call that never happens."],
  ["Customers cancel with one click", "No reason asked, no pause, no better plan offered. Revenue you could have kept walks out the door."],
];

const stack = [
  ["Redesigned screens in Figma", "Desktop + mobile, built on your product and brand", "the core"],
  ["Clickable prototype", "Click through it, share it, test it with users", "included"],
  ["UX notes for every change", "Why it changed and which problem it solves", "included"],
  ["Developer-ready handoff", "Specs, states and assets your team can build today", "included"],
  ["10-minute video walkthrough", "Recorded, so nobody needs a meeting", "included"],
  ["1 revision round", "Change what doesn’t feel right", "included"],
];

const steps = [
  ["Choose & pay", "Pick your result below. You get an invoice and a short intake form."],
  ["Fill the form", "Product link, test login, your numbers, your goals. 10 minutes."],
  ["Get your screens", "Figma file, prototype and video in 5–7 working days."],
  ["Review & ship", "One revision round, then hand it to your developers."],
];

const faq = [
  ["Do I need a call?", "No. Everything runs through the intake form and Figma comments. You can book a call if you want, but you never have to."],
  ["How fast is it really?", "5 working days for Pricing & Checkout or Cancel Flow, 7 for Landing Page or Onboarding. The clock starts when your intake form is complete."],
  ["Do you build the screens too?", "No, this is design. Your developers get a clean handoff. I’m happy to review the build."],
  ["We have no analytics. Does it still work?", "Yes. I work from your live product, a UX review and whatever numbers you have."],
  ["What does it cost in total?", `Each result has a fixed price. 2–3 results get 10% off, all 4 cost ${eur(ALL_FOUR_PRICE)} instead of ${eur(fullPrice)}. Prices are plus VAT.`],
  ["What if I don’t like the result?", "You get one revision round. And if the designs are late, you get your money back."],
  ["Can you sign an NDA?", "Yes. Send it with your intake form."],
  ["Is this only for B2B SaaS?", "No. It works for B2B and B2C SaaS, web apps and platforms with sign-ups and paying users."],
];

export default function MorePayingCustomersPage() {
  return (
    <>
      <TrustBar />

      {/* 1–4 Hero: result + time, fear killer, video, CTA */}
      <section className="relative isolate overflow-hidden py-20 md:py-32">
        <div aria-hidden className="glow -left-20 top-40 -z-10 size-48" />
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <SectionTag>For SaaS founders</SectionTag>
            <h1 className="mt-6 font-display text-[clamp(44px,5.6vw,84px)] font-bold leading-[1.02] text-foreground">
              Turn more trials into paying customers. <span className="text-accent">New screens in 5 days.</span>
            </h1>
            <p className="t-lead mt-6">No sales calls. No 3-month agency project. One fixed price.</p>
            <BuyCta href={BUY} label="Choose your result" className="mt-10" />
          </Reveal>
          <Reveal delay={0.1}>
            <Placeholder className="aspect-video w-full" title="2-minute video" text="You on camera: the problem, one before/after, and how the product works. Record with Loom or Tella." />
          </Reveal>
        </div>
      </section>

      {/* 5 Proof numbers */}
      <section className="border-y border-foreground/10 bg-card">
        <div className="container-site grid grid-cols-2 md:grid-cols-4">
          {[["+15%", "conversion after my EdTech redesign"], ["−30%", "bounce rate, same project"], ["132+", "products designed"], ["10+ yrs", "senior product design"]].map(([v, l]) => (
            <div key={v} className="border-foreground/10 py-8 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
              <p className="font-display text-4xl font-bold text-accent md:text-5xl">{v}</p>
              <p className="mt-1 font-sans text-sm text-foreground/70">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pain */}
      <section className="py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>Sound familiar?</SectionTag>
            <h2 className="t-h2 mt-4 max-w-[1000px] text-foreground">You don’t have a traffic problem. You have a screen problem.</h2>
          </Reveal>
          <div className="mt-12 border-t border-foreground/10">
            {pains.map(([t, d], i) => (
              <Reveal key={t} className="grid gap-3 border-b border-foreground/10 py-8 md:grid-cols-[80px_1fr_1.2fr] md:gap-8">
                <span className="font-display text-4xl font-bold text-accent">0{i + 1}</span>
                <h3 className="font-display text-2xl font-bold text-foreground">{t}</h3>
                <p className="t-body">{d}</p>
              </Reveal>
            ))}
          </div>
          <BuyCta href={BUY} label="Fix my screens" className="mt-12" />
        </div>
      </section>

      {/* Value stack + bonus */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>Everything you get</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">In every result you order</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <ul className="border border-foreground/10 bg-background">
              {stack.map(([t, d, v]) => (
                <li key={t} className="flex items-start justify-between gap-6 border-b border-foreground/10 p-6 last:border-b-0">
                  <span className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-accent" strokeWidth={3} />
                    <span>
                      <span className="block font-display text-lg font-bold text-foreground">{t}</span>
                      <span className="block font-sans text-sm text-foreground/60">{d}</span>
                    </span>
                  </span>
                  <span className="shrink-0 font-sans text-xs uppercase tracking-[0.15em] text-foreground/50">{v}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col justify-between bg-primary p-8 text-primary-foreground md:p-10">
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">Bonus with 2+ results</p>
                <h3 className="t-h3 mt-4">{QUICK_WINS.name}, free</h3>
                <p className="mt-2 font-sans text-base">{QUICK_WINS.text}. Worth {eur(QUICK_WINS.value)}.</p>
              </div>
              <div className="mt-8 border-t border-black/15 pt-6">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-70">Best value</p>
                <p className="mt-2 font-display text-4xl font-bold">All 4 results: {eur(ALL_FOUR_PRICE)}</p>
                <p className="font-sans text-sm">instead of {eur(fullPrice)}, you save {eur(fullPrice - ALL_FOUR_PRICE)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Checkout (calculator) */}
      <section id="checkout" className="scroll-mt-16 py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>Choose your result</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">Which result do you want first?</h2>
            <p className="t-body mt-4 max-w-[640px]">Each result is a fixed set of screens with a fixed price. Pick one, or combine them and save.</p>
          </Reveal>
          <div className="mt-12"><ModuleCalculator /></div>
        </div>
      </section>

      {/* Before / after */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>Before &amp; after</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">Same product. A different first impression.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <Placeholder className="aspect-[4/3]" title="Before / after 1" text="EdTech content page: cluttered vs. readability-first." />
            <Placeholder className="aspect-[4/3]" title="Before / after 2" text="Onboarding or dashboard from a SaaS project." />
            <Placeholder className="aspect-[4/3]" title="Before / after 3" text="Pricing page or signup flow." />
          </div>
          <Link href="/mtb" className="mt-8 inline-block font-sans font-semibold text-accent underline underline-offset-4">Read the EdTech case study (+15% conversion)</Link>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 md:py-32">
        <div className="container-site grid gap-5 md:grid-cols-2">
          <Reveal className="bg-primary p-8 text-primary-foreground md:p-10">
            <h2 className="t-h3">This is for you if…</h2>
            <ul className="mt-6 space-y-3 font-sans text-base">
              {["You run a live SaaS with sign-ups and paying users", "Some screens clearly lose you money", "You have developers to build the new designs", "You want results in days, not months"].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-1 size-4 shrink-0" strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="border border-foreground/10 bg-card p-8 md:p-10">
            <h2 className="t-h3 text-foreground">It’s not for you if…</h2>
            <ul className="mt-6 space-y-3 font-sans text-base text-foreground/70">
              {["You don’t have a product yet", "You want the cheapest designer you can find", "You need someone full-time for months"].map((t) => (
                <li key={t} className="flex gap-3"><X className="mt-1 size-4 shrink-0 text-[#ff6b5e]" strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>How it works</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">Four steps. No meetings.</h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <Reveal key={t} delay={0.06 * i} className="border-t-2 border-accent pt-6">
                <p className="font-display text-5xl font-bold text-foreground/15">0{i + 1}</p>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{t}</h3>
                <p className="t-body mt-2">{d}</p>
              </Reveal>
            ))}
          </ol>
          <BuyCta href={BUY} label="Start with step 1" className="mt-12" />
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionTag>Reviews</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">What founders say</h2>
          </Reveal>
          <div className="mt-12"><ReviewWall reviews={reviews} /></div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="pb-20 md:pb-32">
        <div className="container-site">
          <Reveal className="grid items-center gap-8 bg-primary p-8 text-primary-foreground md:grid-cols-[auto_1fr] md:p-14">
            <div className="grid size-36 place-items-center rounded-full border-2 border-black text-center font-display text-sm font-bold uppercase leading-tight">On time<br />or money<br />back</div>
            <div>
              <h2 className="t-h3">The “On Time or It’s Free” Guarantee</h2>
              <p className="mt-3 max-w-[760px] font-sans text-base">If your screens aren’t delivered within the promised working days after your intake form is complete, you get a full refund. One revision round is always included.</p>
              <BuyCta href={BUY} label="Choose your result" dark className="mt-8" note="" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionTag>FAQ</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">Questions</h2>
            <BuyCta href={BUY} label="Choose your result" className="mt-10" />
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

      {/* Final CTA */}
      <section className="py-24 md:py-36">
        <div className="container-site flex flex-col items-center text-center">
          <h2 className="t-h2 max-w-[1000px] text-foreground">Every week you wait, trials leave without paying.</h2>
          <BuyCta href={BUY} label="Choose your result" className="mt-10 items-center" />
        </div>
      </section>
    </>
  );
}
