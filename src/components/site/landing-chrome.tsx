"use client";

import { CookieSettingsButton } from "./cookie-consent";
import { Link, useBarePath, useT } from "./lang";

/** Sales pages: no header and a one-line footer, so the offer is the only choice. */
const landingPages = ["/product-redesign"];

/** Shows `landing` (or nothing) on sales pages and the normal site header or footer everywhere else. */
export function ChromeSwitch({ landing, children }: { landing?: React.ReactNode; children: React.ReactNode }) {
  return landingPages.includes(useBarePath()) ? landing : children;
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
