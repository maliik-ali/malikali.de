"use client";

import NextLink from "next/link";
import { isEnglishOnly, locales, localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useBarePath, useLang } from "./lang";

const names = { en: "English", de: "Deutsch" } as const;

/** EN | DE switch next to the theme toggle. Each side links to the same page in that language. */
export function LangSwitch({ className }: { className?: string }) {
  const lang = useLang();
  const path = useBarePath();
  if (isEnglishOnly(path)) return null;
  return (
    <nav
      aria-label={lang === "de" ? "Sprache" : "Language"}
      className={cn("flex h-11 shrink-0 items-center rounded-full border border-foreground/15 p-1", className)}
    >
      {locales.map((l) => {
        const on = l === lang;
        return (
          <NextLink
            key={l}
            href={localePath(l, path)}
            hrefLang={l}
            lang={l}
            aria-current={on ? "true" : undefined}
            aria-label={`${l.toUpperCase()}, ${names[l]}`}
            title={names[l]}
            className={cn(
              "grid h-full min-w-9 place-items-center rounded-full px-2 font-display text-sm font-semibold uppercase transition-colors",
              on ? "bg-primary text-primary-foreground" : "text-foreground hover:text-accent"
            )}
          >
            {l}
          </NextLink>
        );
      })}
    </nav>
  );
}
