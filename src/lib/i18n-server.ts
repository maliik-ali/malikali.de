import { lang as langParam } from "next/root-params";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLang, isEnglishOnly, isLang, locales, localePath, tr, type Lang } from "./i18n";
import { site } from "@/content/site";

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

/** Page metadata with canonical + hreflang links for both languages. `path` is the English path, e.g. "/about". */
export async function pageMeta(path: string, meta: Metadata = {}): Promise<Metadata> {
  const lang = await getLang();
  const languages = isEnglishOnly(path) ? { en: path } : Object.fromEntries(locales.map((l) => [l, localePath(l, path)]));
  return {
    ...meta,
    alternates: { canonical: localePath(lang, path), languages: { ...languages, "x-default": localePath(defaultLang, path) } },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: localePath(lang, path),
      locale: lang === "de" ? "de_DE" : "en_US",
      ...(typeof meta.title === "string" ? { title: `${meta.title} — Malik Ali` } : {}),
      ...(meta.description ? { description: meta.description } : {}),
      ...meta.openGraph,
    },
  };
}
