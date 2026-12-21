import { NextResponse, type NextRequest } from "next/server";
import { isEnglishOnly } from "@/lib/i18n";

/**
 * English is the default and has no prefix (/about), German lives under /de (/de/about).
 * Every page is in app/[lang], so unprefixed paths are rewritten to /en internally.
 * /en/... is redirected to the unprefixed URL so each page has one English address.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/de" || pathname.startsWith("/de/")) {
    const bare = pathname.slice(3) || "/";
    if (isEnglishOnly(bare)) {
      const url = request.nextUrl.clone();
      url.pathname = bare;
      return NextResponse.redirect(url, 307);
    }
    return NextResponse.next();
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes, the static /offer page and any file (icon.svg, sitemap.xml, images…)
  matcher: ["/((?!_next|api|offer|.*\\..*).*)"],
};
