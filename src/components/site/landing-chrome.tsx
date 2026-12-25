"use client";

import { framer } from "@/lib/utils";
import { CookieSettingsButton } from "./cookie-consent";
import { LangSwitch } from "./lang-switch";
import { Link, useBarePath, useT } from "./lang";

/** Sales pages: small header with only the logo and the language switch, and a one-line footer, so the offer is the only choice. */
const landingPages = ["/redesign", "/ux-audit", "/design-system"];

/** Shows `landing` on sales pages and the normal site header or footer everywhere else. */
export function ChromeSwitch({ landing, children }: { landing: React.ReactNode; children: React.ReactNode }) {
  return landingPages.includes(useBarePath()) ? landing : children;
}

/** Leaves its content out on /contact, where the page itself already asks to get in touch. */
export function NotOnContact({ children }: { children: React.ReactNode }) {
  return useBarePath() === "/contact" ? null : children;
}

/** Lies on top of the dark hero stage, so it stays dark in both themes. */
export function LandingHeader() {
  const t = useT();
  return (
    <header data-theme="dark" className="absolute inset-x-2 top-2 z-50 md:inset-x-3 md:top-3">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {t("Skip to content", "Zum Inhalt springen")}
      </a>
      <div className="container-site flex h-[80px] items-center justify-between gap-6 md:h-[98px]">
        <Link href="/" aria-label={t("Malik Ali, home", "Malik Ali, Startseite")} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={framer("7cXb6anrbv5rId1Ay1NlaR4K8Zc.svg")} alt="Malik Ali" width={159} height={40} className="h-8 w-auto md:h-10" />
        </Link>
        <LangSwitch />
      </div>
    </header>
  );
}

export function LandingFooter({ year }: { year: React.ReactNode }) {
  const t = useT();
  return (
    <footer className="border-t border-foreground/10 bg-background">
      <div className="container-site flex flex-col items-center gap-3 py-8 font-sans text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>© {year} Malik Ali</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href="/imprint" className="py-1 hover:text-accent">{t("Imprint", "Impressum")}</Link>
          <Link href="/privacy" className="py-1 hover:text-accent">{t("Data Protection", "Datenschutz")}</Link>
          <CookieSettingsButton className="py-1" />
        </div>
      </div>
    </footer>
  );
}
