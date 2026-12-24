import type { Metadata } from "next";
import { AuroraText } from "@/components/site/aurora-text";
import { OwnProducts } from "@/components/products/own-products";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { getT, pageMeta } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/products", {
    title: t("Products", "Produkte"),
    description: t("Tools Malik Ali designed and launched for learners and builders: Deutli and WerkUI.", "Tools, die Malik Ali für Lernende und Entwickler gestaltet und gelauncht hat: Deutli und WerkUI."),
  });
}

export default async function ProductsPage() {
  const t = await getT();
  return (
    <section className="py-20 md:pt-[150px] md:pb-[150px]">
      <div className="container-site">
        <Reveal>
          <SectionTag>{t("PRODUCTS", "PRODUKTE")}</SectionTag>
          <h1 className="t-h2 mt-4 text-foreground">{t("Products", "Meine eigenen")} <AuroraText>{t("I’ve Built", "Produkte")}</AuroraText></h1>
          <p className="t-lead mt-4 text-muted-foreground">{t("Tools I designed and launched for learners and builders.", "Tools, die ich für Lernende und Entwickler gestaltet und gelauncht habe.")}</p>
        </Reveal>
        <OwnProducts className="mt-14" />
      </div>
    </section>
  );
}
