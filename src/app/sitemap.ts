import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/project", "/products", "/contact", "/imprint", "/privacy", ...projects.map((p) => `/${p.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
