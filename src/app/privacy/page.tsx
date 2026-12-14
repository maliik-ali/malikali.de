import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { privacyHtml } from "@/content/legal";

export const metadata: Metadata = { title: "Data Protection" };

export default function PrivacyPage() {
  return <LegalPage title="Data Protection" html={privacyHtml} />;
}
