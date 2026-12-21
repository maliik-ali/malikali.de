"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "./lang";

export const THEME_KEY = "theme";

/**
 * Runs before first paint (inlined in <head>) so a saved light theme never
 * flashes dark. Dark stays the default brand look.
 */
export const themeInitScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

function applyTheme(next: "light" | "dark") {
  const root = document.documentElement;
  if (next === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
}

/**
 * Light/dark switch. Both icons render and CSS shows the right one, so the
 * server HTML matches whatever theme the init script picked (no hydration flash).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useT();
  const label = t("Switch between light and dark mode", "Zwischen hellem und dunklem Modus wechseln");
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !reduce) doc.startViewTransition(() => applyTheme(next));
    else applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full border border-foreground/15 text-foreground transition-colors hover:border-accent hover:text-accent",
        className
      )}
    >
      {/* In dark mode offer the sun (go light); in light mode offer the moon */}
      <Sun className="size-5 light:hidden" strokeWidth={1.8} aria-hidden />
      <Moon className="hidden size-5 light:block" strokeWidth={1.8} aria-hidden />
    </button>
  );
}
