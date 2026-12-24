import type { Metadata } from "next";
import { CardFan } from "@/components/motion/card-fan";
import { UxScan } from "@/components/motion/ux-scan";
import { Head, Sheet } from "@/components/products/redesign/sheet";
import { getProjects } from "@/lib/content";
import { getLang, pageMeta } from "@/lib/i18n-server";
import { tr } from "@/lib/i18n";

/** Hidden page to try motion ideas before they move to a real page. Not linked, not in the sitemap. */
export async function generateMetadata(): Promise<Metadata> {
  return pageMeta("/motion", { title: "Motion Samples", description: "Motion samples", robots: { index: false, follow: false } });
}

export default async function MotionPage() {
  const lang = await getLang();
  const t = tr(lang);
  const projects = await getProjects(lang);
  return (
    <>
      <div aria-hidden className="h-24 md:h-36" />
      <Sheet tone="grey">
        <div className="container-site">
          <Head label={t("Sample 1 · UX Scan", "Beispiel 1 · UX-Scan")} title={t("See What Your Users", "Sehen, woran Ihre Nutzer")} tone={t("Struggle With.", "hängen bleiben.")} />
          <div className="mx-auto max-w-[1040px]"><UxScan /></div>
        </div>
      </Sheet>
      <Sheet tone="dark" className="overflow-hidden">
        <div className="container-site">
          <Head label={t("Sample 2 · Card Fan", "Beispiel 2 · Kartenfächer")} title={t("Real Products.", "Echte Produkte.")} tone={t("Real Results.", "Echte Ergebnisse.")} />
          <CardFan list={projects} />
        </div>
      </Sheet>
    </>
  );
}
