"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, type ComponentProps } from "react";
import { defaultLang, localePath, stripLang, tr, type Lang } from "@/lib/i18n";

const LangContext = createContext<Lang>(defaultLang);

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Current language in Client Components. */
export const useLang = () => useContext(LangContext);
/** Text picker in Client Components: `const t = useT(); t("Hello", "Hallo")`. */
export const useT = () => tr(useLang());

/**
 * Current path without its language prefix ("/de/about" → "/about").
 * Same value on server ("/en/about", the rewritten path) and client ("/about"), so no hydration mismatch.
 */
export const useBarePath = () => stripLang(usePathname() ?? "/");

/** next/link that keeps the visitor in their language: "/about" becomes "/de/about" on German pages. */
export function Link({ href, ...rest }: ComponentProps<typeof NextLink> & { href: string }) {
  const lang = useLang();
  return <NextLink href={localePath(lang, href)} {...rest} />;
}
