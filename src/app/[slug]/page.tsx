import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/site/page-banner";
import { Sparkle } from "@/components/site/icons";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.card, description: p.summary, openGraph: { images: [p.cover] } } : {};
}

/* eslint-disable @next/next/no-img-element */
export default async function CaseStudyPage({ params }: PageProps<"/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  return (
    <>
      <PageBanner tag={p.eyebrow} lines={p.title} className="md:pt-[150px]">
        <Reveal delay={0.15}>
          <p className="t-h4 mt-4 max-w-[1224px] text-white">{p.summary}</p>
        </Reveal>
        <div className="h-20" />
      </PageBanner>

      <Reveal className="relative">
        <div aria-hidden className="glow -left-[70px] -top-[145px] size-[192px]" />
        <img src={p.cover} alt={p.card} className="max-h-[1227px] w-full object-cover" />
      </Reveal>

      <section className="py-16 md:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_388px] lg:gap-10">
          <Reveal>
            <div className="prose-case max-w-[796px]" dangerouslySetInnerHTML={{ __html: p.body }} />
          </Reveal>
          <aside className="lg:pt-15">
            <Reveal className="relative overflow-hidden border border-white/10 bg-[radial-gradient(120%_80%_at_100%_0%,rgba(201,243,29,0.14),transparent_60%),#020202] p-10 lg:sticky lg:top-32">
              <h2 className="t-h4 text-white">Project Information</h2>
              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="font-sans text-base text-muted-foreground">Deliverables:</dt>
                  <dd className="t-h4 text-white">UX/UI Design</dd>
                </div>
                {p.info.map((i) => (
                  <div key={i.label} className="flex flex-col-reverse">
                    <dt className="font-sans text-base text-muted-foreground">{i.label}</dt>
                    <dd className="t-h4 text-white">{i.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="relative px-4 pb-10 md:px-[50px]">
        <div aria-hidden className="glow -left-[70px] -top-[200px] size-[150px]" />
        <div className="space-y-10">
          {p.gallery.map((src, i) => (
            <Reveal key={src}>
              <img src={src} alt={`${p.card} screen ${i + 1}`} loading="lazy" className="w-full rounded-[20px]" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-40">
        <div className="container-site">
          <Reveal className="flex items-start justify-between gap-6">
            <div>
              <SectionTag>Latest Case Studies</SectionTag>
              <h2 className="t-h2 mt-4 text-white">Related Works</h2>
            </div>
            <Sparkle className="hidden size-[134px] shrink-0 animate-float md:block" />
          </Reveal>
          <div className="mt-14">
            <PortfolioGrid slugs={p.related} />
          </div>
        </div>
      </section>
    </>
  );
}
