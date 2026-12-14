import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { imprintHtml } from "@/content/legal";

export const metadata: Metadata = { title: "Imprint" };

export default function ImprintPage() {
  return <LegalPage title="Imprint" html={imprintHtml} />;
}
