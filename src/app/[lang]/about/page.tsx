import type { Metadata } from "next";
import { PageBanner } from "@/components/site/page-banner";
import { ArcBadge } from "@/components/site/arc-badge";
import { CircleButton } from "@/components/site/buttons";
import { Calendar, Check, Mail, ZMark } from "@/components/site/icons";
import { SiteImage } from "@/components/site/site-image";
import { EmailLink, EmailText } from "@/components/site/email";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { TestimonialTicker } from "@/components/sections/testimonials";
import { aboutImage, experience, process, skills, tools } from "@/content/site";
import { cn, framer } from "@/lib/utils";
import { getT, pageMeta } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/about", {
    title: { absolute: t("About Malik Ali | Senior UX/UI Designer in Stuttgart", "Über Malik Ali | Senior UX/UI Designer in Stuttgart") },
    description: t(
      "Malik Ali is a senior UX/UI designer in Stuttgart with an MSc in UX Design, Top Rated Plus on Upwork and vetted by Toptal.",
      "Malik Ali ist Senior UX/UI Designer in Stuttgart: MSc in UX Design, Top Rated Plus auf Upwork und geprüfter Designer bei Toptal."
    ),
    image: aboutImage,
  });
}

/* eslint-disable @next/next/no-img-element */
export default async function AboutPage() {
  const t = await getT();
  return (
    <>
      <PageBanner tag={t("Product Design Expert", "Experte für Produktdesign")} lines={["Malik", "Ali"]} aside={<ArcBadge />} />

      {/* About */}
      <section className="relative overflow-hidden py-24 md:py-40">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_502px]">
          <Reveal>
            <SectionTag>{t("About Me", "Über mich")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Product Designer Based in Germany", "Product Designer in Deutschland")}</h2>
            <div className="t-body mt-6 max-w-[596px] space-y-4">
              <p>{t("Hey Friends — I design SaaS, AI products, and web platforms for startups and founders who want their product to be understood and loved by users.", "Hallo zusammen, ich gestalte SaaS, KI-Produkte und Webplattformen für Startups und Gründer, die wollen, dass Nutzer ihr Produkt verstehen und lieben.")}</p>
              <p>{t("I’ve spent the past several years helping founders turn complex ideas into clean, simple, and scaleable products — dashboards, platforms, marketplaces, and AI-powered tools across Fintech, Edtech, SaaS, and beyond.", "Seit vielen Jahren helfe ich Gründern, komplexe Ideen in klare, einfache und skalierbare Produkte zu verwandeln: Dashboards, Plattformen, Marktplätze und KI-gestützte Tools in Fintech, Edtech, SaaS und darüber hinaus.")}</p>
              <p>{t("My goal is simple: design products users understand, and developers can build with confidence.", "Mein Ziel ist einfach: Produkte gestalten, die Nutzer verstehen und die Entwickler mit Sicherheit umsetzen können.")}</p>
            </div>
            <EmailLink className="group mt-10 flex items-center gap-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary"><Mail className="h-[18px] w-5" /></span>
              <span>
                <span className="block font-sans text-base text-muted-foreground">{t("Email me", "Schreiben Sie mir")}</span>
                <span className="t-h4 block text-foreground transition-colors group-hover:text-accent"><EmailText /></span>
              </span>
            </EmailLink>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <SiteImage src={framer("tRj01KExPucMbMBTjGK8pbKGw.png")} alt="" aria-hidden sizes="(min-width: 1024px) 502px, 92vw" loading="lazy" className="r-card absolute inset-0 size-full object-cover" />
            <SiteImage src={aboutImage} alt="Malik Ali" sizes="(min-width: 1024px) 502px, 92vw" loading="lazy" className="r-card relative aspect-[502/802] w-full object-cover" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-background light:hidden" />
            <ZMark className="absolute bottom-0 right-0 size-[100px]" />
          </Reveal>
        </div>
      </section>

      {/* Work process */}
      <section className="relative overflow-hidden pb-24 md:pb-40">
        <div aria-hidden className="glow -right-[122px] top-1/2 size-[192px]" />
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("My End-to-End", "Von Anfang bis Ende")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Work Process", "Arbeitsprozess")}</h2>
          </Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {process(t).map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08} className="r-card group h-full border border-foreground/5 bg-background p-8 transition-colors hover:border-accent/40 md:min-h-[467px]">
                  <img src={p.icon} alt="" width={62} height={61} loading="lazy" className="h-[61px] w-[62px] transition-transform duration-500 group-hover:rotate-12 light:rounded-2xl light:bg-ink light:p-2.5" />
                  <h3 className="t-h4 mt-14 text-soft">{p.title}</h3>
                  <p className="t-body mt-6">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tools & Tech */}
      <section className="bg-card py-24 md:py-40">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[600px_1fr]">
          <Reveal>
            <SectionTag>{t("Professional Skills", "Fachliche Kompetenzen")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Tools & Tech", "Tools & Technik")}</h2>
            <ul className="mt-6 grid gap-x-15 gap-y-6 sm:grid-cols-2">
              {skills(t).map((s) => (
                <li key={s} className="t-h4 flex items-center gap-4 text-foreground">
                  <Check className="h-5 w-6 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
            <CircleButton href="/contact" className="mt-10">{t("Contact", "Kontakt")}</CircleButton>
          </Reveal>
          <ul className="grid grid-cols-3 gap-4 justify-self-center sm:gap-14 lg:justify-self-end">
            {tools.map((t, i) => (
              <li key={t.name}>
                <Reveal delay={i * 0.05} className="group flex h-[180px] w-[100px] flex-col items-center justify-center gap-3 rounded-full bg-background transition-colors hover:bg-muted/40 light:bg-background light:ring-1 light:ring-foreground/10 light:hover:ring-accent/40 sm:h-[207px] sm:w-[146px]">
                  <img src={t.icon} alt="" width={65} height={65} loading="lazy" className="size-12 transition-transform duration-500 group-hover:-translate-y-1 sm:size-[65px]" />
                  <span className="font-sans text-base text-foreground">{t.name}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Education and experience */}
      <section className="relative overflow-hidden py-24 md:py-40">
        <div aria-hidden className="glow -left-12 top-[577px] size-24" />
        <div className="container-site">
          <Reveal>
            <SectionTag>{t("Teams I Worked With", "Teams, mit denen ich gearbeitet habe")}</SectionTag>
            <h2 className="t-h2 mt-4 max-w-[808px] text-foreground">{t("Education and Experience", "Ausbildung und Erfahrung")}</h2>
          </Reveal>
          <ol className="relative mt-14 space-y-4 md:pl-24">
            <span aria-hidden className="absolute bottom-8 left-[15px] top-8 hidden w-px bg-foreground/10 md:block" />
            {experience(t).map((e, i) => (
              <li key={e.title} className="relative">
                <span aria-hidden className="absolute -left-24 top-1/2 hidden size-8 -translate-y-1/2 rounded-full border border-accent bg-background p-2 md:block">
                  <span className="block size-full rounded-full bg-primary" />
                </span>
                <Reveal delay={i * 0.06} className="r-card flex flex-col gap-4 bg-card p-6 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:gap-6 md:p-10">
                  <img src={e.icon} alt="" width={56} height={56} loading="lazy" className={cn("size-14 shrink-0 rounded-full bg-white", "padded" in e && e.padded ? "object-contain p-1.5" : "object-cover")} />
                  <div className="min-w-0 flex-1">
                    <h3 className="t-h4 text-foreground">{e.title}</h3>
                    <p className="font-sans text-base text-muted-foreground">{e.org} • {e.place}</p>
                  </div>
                  <p className="flex items-center gap-2 font-sans text-base text-muted-foreground">
                    <Calendar className="size-6" />
                    {e.time}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TestimonialTicker />
    </>
  );
}
