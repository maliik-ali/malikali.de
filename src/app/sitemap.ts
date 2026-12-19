import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const paths = ["", "/about", "/project", "/contact", "/ux-audit", "/product-redesign", "/design-system", "/imprint", "/privacy", ...projects.map((p) => `/${p.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
