/**
 * Two languages: English (default, no URL prefix) and German (under /de).
 * src/proxy.ts rewrites "/about" to "/en/about" internally, so every page lives in app/[lang].
 */
export const locales = ["en", "de"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export const isLang = (v: string): v is Lang => (locales as readonly string[]).includes(v);

/**
 * Pages that stay English-only until Ali approves the English version.
 * /de/... of these redirects to English and the language switch is hidden there.
 * Their own texts are plain English; the shared sections are in both languages already.
 */
export const englishOnly: string[] = ["/ux-audit", "/design-system"];
export const isEnglishOnly = (path: string) => englishOnly.some((p) => path === p || path.startsWith(`${p}/`) || path.startsWith(`${p}#`));

/** Pick the text for a language: `const t = tr(lang); t("Hello", "Hallo")`. Works for any value, not only strings. */
export type T = <V>(en: V, de: V) => V;
export const tr = (lang: Lang): T => (en, de) => (lang === "de" ? de : en);

/** Internal path for a language: localePath("de", "/about") → "/de/about". Leaves external links and pure #hashes alone. */
export function localePath(lang: Lang, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (lang === defaultLang) return href;
  if (isEnglishOnly(href)) return href;
  if (href === "/") return `/${lang}`;
  if (href.startsWith("/#")) return `/${lang}${href.slice(1)}`;
  return `/${lang}${href}`;
}

/** Path without its language prefix: "/de/about" → "/about", "/en" → "/". */
export function stripLang(pathname: string): string {
  const m = pathname.match(/^\/(en|de)(?=\/|$)/);
  if (!m) return pathname || "/";
  return pathname.slice(m[0].length) || "/";
}

/** Number formatting per language: 3490 → "3,490" (en) / "3.490" (de). */
export const eur = (lang: Lang, n: number) => (lang === "de" ? `${n.toLocaleString("de-DE")} €` : `€${n.toLocaleString("en-US")}`);
