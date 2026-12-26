import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/content";
import { localePath } from "@/lib/i18n";

/** Every page in English (no prefix) and German (/de), with hreflang alternates. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const paths = ["/", "/about", "/project", "/redesign", "/ux-audit", "/design-system", "/contact", "/imprint", "/privacy", ...projects.map((p) => `/${p.slug}`)];
  const url = (p: string) => `${site.url}${p === "/" ? "" : p}`;
  return paths.flatMap((p) => {
    const languages = { en: url(localePath("en", p)), de: url(localePath("de", p)) };
    return [
      { url: languages.en, alternates: { languages } },
      { url: languages.de, alternates: { languages } },
    ];
  });
}
