import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import { ServiceBar } from "@/components/site/service-bar";
import { SiteNav } from "@/components/site/site-nav";
import { ChromeSwitch, LandingFooter, LandingHeader } from "@/components/site/landing-chrome";
import { SiteFooter, Year } from "@/components/site/site-footer";
import { themeInitScript } from "@/components/site/theme-toggle";
import { LangProvider } from "@/components/site/lang";
import { Analytics } from "@/components/site/analytics";
import { CookieConsent } from "@/components/site/cookie-consent";
import { site, siteText } from "@/content/site";
import { getLang } from "@/lib/i18n-server";
import { locales, tr } from "@/lib/i18n";
import "./globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const { title, description } = siteText(tr(lang));
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: "%s — Malik Ali" },
    description,
    // Google Search Console ownership; keep it, removing it ends the verification
    verification: { google: "Bf1DH05IdsAwElbv5SDCodhROnqI9q5SXtl8YGEOAoY" },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLang();
  return (
    <html lang={lang} className="antialiased" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before paint */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <LangProvider lang={lang}>
          <ServiceBar />
          <ChromeSwitch landing={<LandingHeader />}><SiteNav /></ChromeSwitch>
          <main id="main" className="flex-1">{children}</main>
          <ChromeSwitch landing={<LandingFooter year={<Year />} />}><SiteFooter /></ChromeSwitch>
          <CookieConsent />
          <Analytics />
        </LangProvider>
      </body>
    </html>
  );
}
