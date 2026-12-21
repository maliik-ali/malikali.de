import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { imprintHtml } from "@/content/legal";
import { getLang, getT, pageMeta } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/imprint", { title: t("Imprint", "Impressum") });
}

export default async function ImprintPage() {
  const lang = await getLang();
  return <LegalPage title={lang === "de" ? "Impressum" : "Imprint"} html={imprintHtml[lang]} />;
}
