import type { Metadata } from "next";
import { PageBanner } from "@/components/site/page-banner";
import { PillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { site } from "@/content/site";
import { getT, pageMeta } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/contact", { title: t("Contact", "Kontakt") });
}

export default async function ContactPage() {
  const t = await getT();
  return (
    <>
      <PageBanner tag={t("Say Hi!", "Hallo!")} lines={t(["Contact", "today!"], ["Melden", "Sie sich!"])} className="md:pb-20" />
      <section className="py-24 md:py-40">
        <Reveal className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionTag>{t("Estimate Your Project", "Projekt anfragen")}</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">{t("Get in Touch", "Schreiben Sie mir")}</h2>
          </div>
          <PillButton href={site.contactForm} className="self-start md:self-auto">{t("Contact", "Kontakt")}</PillButton>
        </Reveal>
      </section>
    </>
  );
}
