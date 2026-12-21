import type { Metadata } from "next";
import { PageBanner } from "@/components/site/page-banner";
import { ArcBadge } from "@/components/site/arc-badge";
import { getProjects } from "@/lib/content";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { CoreFocus } from "@/components/sections/core-focus";
import { FeaturedTestimonial } from "@/components/sections/testimonials";

import { getLang, getT, pageMeta } from "@/lib/i18n-server";
import { tr } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/project", { title: t("Projects", "Projekte") });
}

export default async function ProjectsPage() {
  const lang = await getLang();
  const t = tr(lang);
  const projects = await getProjects(lang);
  return (
    <>
      <PageBanner tag={t("Case Studies", "Fallstudien")} lines={t(["Selected", "work"], ["Ausgewählte", "Arbeiten"])} aside={<ArcBadge />}>
        <div className="mt-14 md:mt-20">
          <PortfolioGrid list={projects} />
        </div>
      </PageBanner>
      <div className="pt-16">
        <CoreFocus withTag={false} />
      </div>
      <FeaturedTestimonial />
    </>
  );
}
