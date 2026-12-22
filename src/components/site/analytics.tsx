"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, CONSENT_KEY, hasConsent } from "./cookie-consent";

// GA4 is configured inside this container. Never add gtag.js or the G- ID here, or visits count twice.
const GTM_ID = "GTM-MQDZGMDD";

declare global {
  interface Window {
    dataLayer?: unknown[];
    __gtmLoaded?: boolean;
  }
}

function loadGtm() {
  if (window.__gtmLoaded || !hasConsent("analytics")) return;
  window.__gtmLoaded = true;
  const dl = (window.dataLayer = window.dataLayer || []);
  // GTM only accepts consent commands as an `arguments` object, not as an array
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    dl.push(arguments);
  }
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  dl.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

/** Deletes _ga and _ga_*. GA sets them on the widest domain it can, so try every parent domain. */
function clearGaCookies() {
  const names = document.cookie
    .split("; ")
    .map((c) => c.split("=")[0])
    .filter((n) => n === "_ga" || n.startsWith("_ga_"));
  const parts = location.hostname.split(".");
  for (const name of names) {
    const expire = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expire;
    parts.forEach((_, i) => {
      document.cookie = `${expire}; domain=.${parts.slice(i).join(".")}`;
    });
  }
}

/** Loads GTM after analytics consent, stops it again on withdrawal and reports contact clicks. */
export function Analytics() {
  useEffect(() => {
    const applyConsent = () => {
      if (hasConsent("analytics")) return loadGtm();
      clearGaCookies();
      // A running GTM can't be unloaded, only a fresh page is free of it
      if (window.__gtmLoaded) location.reload();
    };
    // The choice was changed in another open tab
    const onStorage = (e: StorageEvent) => {
      if (e.key === CONSENT_KEY || e.key === null) applyConsent();
    };
    const onClick = (e: MouseEvent) => {
      if (!window.__gtmLoaded || !hasConsent("analytics")) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") || "";
      const method = href.startsWith("mailto:")
        ? "email"
        : /forms\.gle|docs\.google\.com\/forms/.test(href)
          ? "google_form"
          : null;
      if (method) window.dataLayer?.push({ event: "generate_lead", method });
    };

    applyConsent();
    window.addEventListener(CONSENT_EVENT, applyConsent);
    window.addEventListener("storage", onStorage);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(CONSENT_EVENT, applyConsent);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
