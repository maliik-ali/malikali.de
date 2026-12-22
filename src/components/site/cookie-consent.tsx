"use client";

import { useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, useT } from "./lang";

export const CONSENT_KEY = "cookie-consent";
const OPEN_EVENT = "cookie-consent:open";
export const CONSENT_EVENT = "cookie-consent-change";

export type Consent = { v: 1; necessary: true; analytics: boolean; at: string };

/** Saved choice, or null if the visitor hasn't chosen yet. */
export function readConsent(): Consent | null {
  try {
    const c = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
    return c?.v === 1 ? c : null;
  } catch {
    return null;
  }
}

/**
 * Gate for every optional script (see analytics.tsx):
 * check `hasConsent("analytics")` and listen for CONSENT_EVENT.
 */
export const hasConsent = (kind: "analytics") => readConsent()?.[kind] === true;

function saveConsent(analytics: boolean) {
  const c: Consent = { v: 1, necessary: true, analytics, at: new Date().toISOString() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(c));
  } catch {}
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Privacy / cookie notice. Shows on the first visit and again from "Cookie settings" in the footer. */
export function CookieConsent() {
  const t = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Read storage after mount so server and client HTML match
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!readConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (analytics: boolean) => {
    saveConsent(analytics);
    setOpen(false);
  };

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      className="r-card fixed inset-x-3 bottom-3 z-[70] border border-foreground/15 bg-card p-6 text-foreground shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-[440px] md:p-7"
    >
      <button
        type="button"
        onClick={() => choose(false)}
        aria-label={t("Close and use only necessary storage", "Schließen und nur notwendige Speicherung nutzen")}
        className="absolute right-3 top-3 grid size-9 place-items-center text-foreground/60 transition-colors hover:text-accent"
      >
        <X className="size-5" />
      </button>
      <p id="cookie-title" className="flex items-center gap-3 font-display text-xl font-bold">
        <Cookie className="size-6 text-accent" strokeWidth={1.8} aria-hidden />
        {t("Your privacy", "Ihre Privatsphäre")}
      </p>
      <p id="cookie-text" className="mt-3 pr-2 font-sans text-sm leading-relaxed text-foreground/75">
        {t(
          "This website uses technically necessary storage, for example to remember your theme and this choice. With your consent, it also uses Google Analytics to count visits and contact clicks. You can withdraw your consent at any time under “Cookie settings” at the bottom of the page.",
          "Diese Website nutzt technisch notwendige Speicherung, zum Beispiel für Ihr Farbschema und diese Auswahl. Mit Ihrer Einwilligung nutzt sie außerdem Google Analytics, um Besuche und Kontakt-Klicks zu zählen. Ihre Einwilligung können Sie jederzeit unten auf der Seite unter „Cookie-Einstellungen“ widerrufen."
        )}{" "}
        <Link href="/privacy" className="font-semibold text-foreground underline underline-offset-4 hover:text-accent">
          {t("Privacy policy", "Datenschutzerklärung")}
        </Link>
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <ConsentButton onClick={() => choose(false)}>{t("Only necessary", "Nur notwendige")}</ConsentButton>
        <ConsentButton onClick={() => choose(true)} primary>
          {t("Accept all", "Alle akzeptieren")}
        </ConsentButton>
      </div>
    </section>
  );
}

function ConsentButton({ primary, className, ...rest }: React.ComponentProps<"button"> & { primary?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "t-btn inline-flex h-12 items-center justify-center rounded-full px-5 text-sm transition-colors",
        primary
          ? "bg-primary text-primary-foreground hover:bg-primary-hover hover:text-primary-hover-foreground"
          : "border border-foreground/25 text-foreground hover:border-accent hover:text-accent",
        className
      )}
      {...rest}
    />
  );
}

/** Footer link that reopens the notice so visitors can change their choice any time. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const t = useT();
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={cn("hover:text-accent", className)}>
      {t("Cookie settings", "Cookie-Einstellungen")}
    </button>
  );
}
