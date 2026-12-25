import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/site/page-banner";
import { Sparkle } from "@/components/site/icons";
import { SiteImage } from "@/components/site/site-image";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { StackGallery } from "@/components/sections/stack-gallery";
import { getProject, getProjects } from "@/lib/content";
import { caseStudySeo } from "@/content/seo";
import { toCard } from "@/content/projects";
import { getLang, pageMeta } from "@/lib/i18n-server";
import { tr } from "@/lib/i18n";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const lang = await getLang();
  const p = await getProject((await params).slug, lang);
  if (!p) return {};
  const seo = caseStudySeo[p.slug]?.[lang];
  return pageMeta(`/${p.slug}`, {
    title: seo ? { absolute: seo.title } : p.card,
    description: seo?.description ?? p.summary,
    image: p.banner,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/[slug]">) {
  const lang = await getLang();
  const t = tr(lang);
  const p = await getProject((await params).slug, lang);
  if (!p) notFound();
  const all = await getProjects(lang);
  const related = p.related.map((s) => all.find((x) => x.slug === s)).filter((x) => x !== undefined);

  return (
    <>
      <PageBanner tag={p.eyebrow} lines={p.title} className="md:pt-[150px]">
        <Reveal delay={0.15}>
          <p className="t-h4 mt-4 max-w-[1224px] text-foreground">{p.summary}</p>
        </Reveal>
        <div className="h-20" />
      </PageBanner>

      <Reveal className="relative">
        <div aria-hidden className="glow -left-[70px] -top-[145px] size-[192px]" />
        <SiteImage src={p.banner} alt={p.card} sizes="(max-width: 767px) 120vw, 100vw" fetchPriority="high" className="aspect-[1920/1227] w-full object-cover" />
      </Reveal>

      <section className="py-16 md:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_388px] lg:gap-10">
          <Reveal>
            <div className="prose-case max-w-[796px]" dangerouslySetInnerHTML={{ __html: p.body }} />
          </Reveal>
          <aside className="lg:pt-15">
            <Reveal className="r-card relative overflow-hidden border border-foreground/10 bg-[radial-gradient(120%_80%_at_100%_0%,rgba(201,243,29,0.14),transparent_60%),var(--card)] p-10 lg:sticky lg:top-32">
              <h2 className="t-h4 text-foreground">{t("Project Information", "Projektinformationen")}</h2>
              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="font-sans text-base text-muted-foreground">{t("Deliverables:", "Leistungen:")}</dt>
                  <dd className="t-h4 text-foreground">UX/UI Design</dd>
                </div>
                {p.info.map((i) => (
                  <div key={i.label} className="flex flex-col-reverse">
                    <dt className="font-sans text-base text-muted-foreground">{i.label}</dt>
                    <dd className="t-h4 text-foreground">{i.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="relative px-4 pb-10 md:px-[50px]">
        <div aria-hidden className="glow -left-[70px] -top-[200px] size-[150px]" />
        <StackGallery images={p.gallery} title={p.card} screenLabel={t("screen", "Screen")} />
      </section>

      <section className="py-24 md:py-40">
        <div className="container-site">
          <Reveal className="flex items-start justify-between gap-6">
            <div>
              <SectionTag>{t("Latest Case Studies", "Weitere Fallstudien")}</SectionTag>
              <h2 className="t-h2 mt-4 text-foreground">{t("Related Works", "Ähnliche Projekte")}</h2>
            </div>
            <Sparkle className="hidden size-[134px] shrink-0 animate-float md:block" />
          </Reveal>
          <div className="mt-14">
            <PortfolioGrid list={related.map(toCard)} />
          </div>
        </div>
      </section>
    </>
  );
}
