import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { privacyHtml } from "@/content/legal";
import { getLang, getT, pageMeta } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/privacy", { title: t("Data Protection", "Datenschutzerklärung") });
}

export default async function PrivacyPage() {
  const lang = await getLang();
  return <LegalPage title={lang === "de" ? "Datenschutz" : "Data Protection"} html={privacyHtml[lang]} />;
}
