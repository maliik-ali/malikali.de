import type { Metadata } from "next";
import { PageBanner } from "@/components/site/page-banner";
import { ArcBadge } from "@/components/site/arc-badge";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { CoreFocus } from "@/components/sections/core-focus";
import { FeaturedTestimonial } from "@/components/sections/testimonials";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageBanner tag="Case Studies" lines={["Selected", "work"]} aside={<ArcBadge href="https://malikali.webflow.io/work" />}>
        <div className="mt-14 md:mt-20">
          <PortfolioGrid />
        </div>
      </PageBanner>
      <div className="pt-16">
        <CoreFocus withTag={false} />
      </div>
      <FeaturedTestimonial />
    </>
  );
}
