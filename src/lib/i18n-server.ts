import { lang as langParam } from "next/root-params";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLang, isEnglishOnly, isLang, locales, localePath, tr, type Lang } from "./i18n";
import { shareImage, site, siteText } from "@/content/site";

/** Current language in any Server Component (from the [lang] root segment). */
export async function getLang(): Promise<Lang> {
  const l = await langParam();
  if (!isLang(l)) notFound();
  return l;
}

/** Text picker for the current language: `const t = await getT()`. */
export async function getT() {
  return tr(await getLang());
}

type PageMeta = Omit<Metadata, "title" | "description" | "openGraph" | "twitter"> & {
  /** Short title ("Contact") gets " — Malik Ali" added; `{ absolute }` is used as it is. Default: the site title. */
  title?: string | { absolute: string };
  description?: string;
  /** Share image URL. Default: the site's share image. */
  image?: string;
};

/**
 * Page metadata: canonical + hreflang links for both languages, and Open Graph / Twitter tags
 * that match the title and description. `path` is the English path, e.g. "/about".
 */
export async function pageMeta(path: string, { title, description, image = shareImage, ...meta }: PageMeta = {}): Promise<Metadata> {
  const lang = await getLang();
  const text = siteText(tr(lang));
  const languages = isEnglishOnly(path) ? { en: path } : Object.fromEntries(locales.map((l) => [l, localePath(l, path)]));
  const fullTitle = !title ? text.title : typeof title === "string" ? `${title} — ${site.name}` : title.absolute;
  const desc = description ?? text.description;
  return {
    ...meta,
    title: { absolute: fullTitle },
    description: desc,
    alternates: { canonical: localePath(lang, path), languages: { ...languages, "x-default": localePath(defaultLang, path) } },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: localePath(lang, path),
      locale: lang === "de" ? "de_DE" : "en_US",
      title: fullTitle,
      description: desc,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [image] },
  };
}
