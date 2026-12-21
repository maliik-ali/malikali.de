"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { LimeButton } from "./buttons";
import { ThemeToggle } from "./theme-toggle";
import { LangSwitch } from "./lang-switch";
import { Link, useBarePath, useT } from "./lang";
import { siteText } from "@/content/site";
import { projects } from "@/content/projects";
import { cn, framer } from "@/lib/utils";

const caseSlugs = new Set(projects.map((p) => `/${p.slug}`));

export function SiteNav() {
  const pathname = useBarePath();
  const t = useT();
  const text = siteText(t);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/project" && caseSlugs.has(pathname));
  const current = text.nav.find((l) => active(l.href))?.href ?? null;
  const lit = hover ?? current;

  return (
    <header className="relative z-50 bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {t("Skip to content", "Zum Inhalt springen")}
      </a>
      <div className="container-site flex h-[80px] items-center justify-between gap-6 md:h-[98px]">
        <Link href="/" aria-label={t("Malik Ali, home", "Malik Ali, Startseite")} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={framer("7cXb6anrbv5rId1Ay1NlaR4K8Zc.svg")} alt="Malik Ali" width={159} height={40} className="theme-invert h-8 w-auto md:h-10" />
        </Link>

        <nav aria-label={t("Main", "Hauptmenü")} className="relative hidden lg:block" onMouseLeave={() => setHover(null)}>
          <ul className="flex items-center gap-2 px-2.5">
            {text.nav.map((l) => (
              <li key={l.href} className="relative">
                <Link
                  href={l.href}
                  onMouseEnter={() => setHover(l.href)}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={cn("block px-4 pb-3 pt-0 font-display text-base font-medium transition-colors", lit === l.href ? "text-accent" : "text-nav hover:text-accent")}
                >
                  {l.label}
                </Link>
                {lit === l.href && (
                  <motion.span layoutId="nav-underline" className="absolute inset-x-2 -bottom-px z-10 h-0.5 bg-primary light:bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
              </li>
            ))}
          </ul>
          <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-muted" />
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangSwitch />
          <ThemeToggle />
          <LimeButton href="/contact" className="hidden sm:inline-flex">{text.contact}</LimeButton>
          <button
            type="button"
            className="grid size-11 place-items-center text-foreground lg:hidden"
            aria-label={open ? t("Close menu", "Menü schließen") : t("Open menu", "Menü öffnen")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t("Mobile", "Mobilmenü")}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-background lg:hidden"
          >
            <div className="container-site flex h-[80px] items-center justify-between">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={framer("7cXb6anrbv5rId1Ay1NlaR4K8Zc.svg")} alt="Malik Ali" width={159} height={40} className="theme-invert h-8 w-auto" />
              <div className="flex items-center gap-3">
                <LangSwitch />
                <ThemeToggle />
                <button type="button" className="grid size-11 place-items-center text-foreground" aria-label={t("Close menu", "Menü schließen")} onClick={() => setOpen(false)}>
                  <X className="size-7" />
                </button>
              </div>
            </div>
            <ul className="container-site flex flex-col gap-2 pt-6">
              {[...text.nav, { href: "/contact", label: text.contact }].map((l) => (
                <li key={l.href} className="border-b border-foreground/10">
                  <Link href={l.href} className={cn("block py-5 font-display text-3xl font-semibold", active(l.href) ? "text-accent" : "text-foreground")}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
