import type { Metadata } from "next";
import { PageBanner } from "@/components/site/page-banner";
import { ArcBadge } from "@/components/site/arc-badge";
import { getProjects } from "@/lib/content";
import { OwnProducts } from "@/components/products/own-products";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { CoreFocus } from "@/components/sections/core-focus";
import { FeaturedTestimonial } from "@/components/sections/testimonials";

import { toCard } from "@/content/projects";
import { getLang, getT, pageMeta } from "@/lib/i18n-server";
import { tr } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/project", {
    title: t("Work", "Arbeiten"),
    description: t(
      "Client case studies and own products by Malik Ali: SaaS platforms, redesigns, Deutli and WerkUI.",
      "Kundenprojekte und eigene Produkte von Malik Ali: SaaS-Plattformen, Redesigns, Deutli und WerkUI."
    ),
  });
}

export default async function WorkPage() {
  const lang = await getLang();
  const t = tr(lang);
  const projects = await getProjects(lang);
  return (
    <>
      <PageBanner tag="Portfolio" lines={t(["Selected", "work"], ["Meine", "Arbeiten"])} aside={<ArcBadge />}>
        <section id="client-work" className="mt-16 md:mt-28">
          <Reveal>
            <SectionTag>{t("Case Studies", "Fallstudien")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Client Work", "Kundenprojekte")}</h2>
          </Reveal>
          <div className="mt-10 md:mt-14">
            <PortfolioGrid list={projects.map(toCard)} />
          </div>
        </section>
      </PageBanner>
      <section id="own-products" className="pt-16 md:pt-40">
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("From Idea to Launch", "Von der Idee bis zum Launch")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Products I’ve Built", "Eigene Produkte")}</h2>
          </Reveal>
          <OwnProducts className="mt-10 md:mt-14" />
        </div>
      </section>
      <div className="pt-16 md:pt-24">
        <CoreFocus withTag={false} />
      </div>
      <FeaturedTestimonial />
    </>
  );
}
