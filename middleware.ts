import {
  defaultDictionary,
  dictionaryCodes,
  TLocale,
} from "@/app/[lang]/dictionaries";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextRequest, NextResponse } from "next/server";

function getLocale(request: NextRequest): TLocale {
  // Check for locale cookie
  const cookieLocale = request.cookies.get("lang")?.value;
  if (cookieLocale && dictionaryCodes.includes(cookieLocale as TLocale)) {
    return cookieLocale as TLocale;
  }

  // Check Accept-Language header
  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    const preferredLocale = acceptLanguage
      .split(",")[0]
      .split("-")[0]
      .toLowerCase();

    if (dictionaryCodes.includes(preferredLocale as TLocale)) {
      return preferredLocale as TLocale;
    }
  }

  // Use Negotiator for more robust locale matching
  const headers = {
    "accept-language":
      request.headers.get("accept-language") || defaultDictionary,
  };

  const languages = new Negotiator({ headers }).languages();

  // The match function returns a string, so we need to cast it to Locale
  return match(languages, dictionaryCodes, defaultDictionary) as TLocale;
}

// Clerk middleware is required for Clerk to detect usage
// Authentication should be handled in Layout components or Route Handlers
// This middleware only handles locale routing
export default clerkMiddleware(async (auth, req) => {
  const pathname = req.nextUrl.pathname;

  if (pathname === "/robots.txt" || pathname === "/sitemap.xml") {
    return NextResponse.next();
  }

  // Check if the pathname is missing a locale
  const pathnameHasLocale = dictionaryCodes.some(
    (locale: string) =>
      pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (!pathnameHasLocale) {
    const locale = getLocale(req);
    const newUrl = new URL(`/${locale}${pathname}`, req.url);
    newUrl.search = req.nextUrl.search;
    return NextResponse.redirect(newUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, and skip ALL api routes
    "/((?!_next|api|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Only include trpc routes
    "/trpc(.*)",
  ],
};
