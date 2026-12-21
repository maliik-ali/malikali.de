import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Gauge, TrendingUp } from "lucide-react";
import { getProjects } from "@/lib/content";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { ProductCards } from "@/components/products/product-cards";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { ReviewWall, reviews, TrustBar } from "@/components/saas/bits";
import { aboutImage, site } from "@/content/site";

export const metadata: Metadata = {
  title: "SaaS design products: fixed price, no sales calls",
  description: "Pick the result you want for your SaaS: more paying customers, faster shipping, BFSG-ready accessibility. Fixed price, delivered in days.",
  robots: { index: false, follow: false }, // preview until Ali launches it
};

const pillars = [
  { icon: TrendingUp, title: "Convert more", text: "Turn the visitors and trials you already have into paying customers.", href: "/saas/more-paying-customers" },
  { icon: Gauge, title: "Ship faster", text: "Give your developers one clear design system, so new features go out faster.", href: "#products" },
  { icon: BadgeCheck, title: "Stay compliant", text: "Make your product accessible and BFSG-ready before a client or a law asks for it.", href: "#products" },
];

export default async function SaasStorePage() {
  const projects = await getProjects();
  return (
    <>
      <TrustBar />

      <section className="relative isolate overflow-hidden py-24 md:py-36">
        <div aria-hidden className="glow -left-20 top-40 -z-10 size-48" />
        <div className="container-site">
          <Reveal>
            <SectionTag>Malik Ali · SaaS UX/UI designer</SectionTag>
            <h1 className="t-giant mt-6 max-w-[1150px] text-foreground">Better screens. More paying customers.</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="t-lead mt-8 max-w-[860px]">Design products for SaaS founders. Pick the result you want, pay a fixed price, and get your new screens in days. No sales calls, no 3-month agency project.</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-12 flex flex-wrap gap-4">
            <Link href="#products" className="t-btn inline-flex h-16 items-center gap-2 bg-primary px-8 text-primary-foreground transition-colors hover:bg-primary-hover hover:text-primary-hover-foreground">
              See products <ArrowUpRight className="size-5" />
            </Link>
            <Link href="#work" className="t-btn inline-flex h-16 items-center border border-foreground/20 px-8 text-foreground transition-colors hover:border-accent hover:text-accent">
              View my work
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-foreground/10">
        <div className="container-site grid md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={0.06 * i} className="border-foreground/10 py-10 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
              <Link href={p.href} className="group block">
                <p.icon className="size-8 text-accent" strokeWidth={1.6} />
                <h2 className="mt-6 font-display text-2xl font-bold text-foreground group-hover:text-accent">{p.title}</h2>
                <p className="t-body mt-2">{p.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ProductCards />

      <section id="work" className="scroll-mt-20 bg-card py-24 md:py-36">
        <div className="container-site">
          <Reveal>
            <SectionTag>Proof</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">SaaS products I’ve redesigned</h2>
          </Reveal>
          <div className="mt-12 md:mt-16"><PortfolioGrid list={projects} /></div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="container-site">
          <Reveal>
            <SectionTag>Reviews</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">What founders say</h2>
          </Reveal>
          <div className="mt-12 md:mt-16"><ReviewWall reviews={reviews} /></div>
        </div>
      </section>

      <section className="bg-card py-24 md:py-36">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[320px_1fr]">
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={aboutImage} alt="Malik Ali" loading="lazy" className="aspect-[4/5] w-full max-w-[320px] object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionTag>Who you work with</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">One senior designer. No agency layers.</h2>
            <p className="t-body mt-6 max-w-[720px]">I’m Malik, a senior SaaS product designer in Stuttgart with 10+ years of experience and an MSc in UX Design. I’ve designed 132+ products used by over 1M people. Every product here is delivered by me personally.</p>
            <Link href="/about" className="mt-6 inline-block font-sans font-semibold text-accent underline underline-offset-4">More about me</Link>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site flex flex-col items-start justify-between gap-4 border border-foreground/10 p-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold text-foreground">Need help choosing?</p>
            <p className="t-body">Email me what you want to improve, and I’ll tell you which product fits. No call needed.</p>
          </div>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Which product fits my SaaS?")}`} className="t-btn inline-flex h-14 items-center border border-foreground/20 px-6 text-foreground hover:border-accent hover:text-accent">Email support</a>
        </div>
      </section>
    </>
  );
}
