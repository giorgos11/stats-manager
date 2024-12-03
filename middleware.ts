import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import createIntlMiddleware from "next-intl/middleware";

const protectedRoutes = ["(.*)new-user(.*)", "(.*)create/(.*)"];
const isProtectedRoute = createRouteMatcher(protectedRoutes);

// Set up next-intl middleware
const intlMiddleware = createIntlMiddleware({
  locales: ["en", "el"], // Your supported locales
  defaultLocale: "en", // Default locale
});

// Combine Clerk and next-intl middleware
export default clerkMiddleware(async (auth, req) => {
  // Handle Clerk authentication for protected routes
  if (isProtectedRoute(req)) await auth.protect();

  // Handle localization with next-intl middleware
  const intlResponse = intlMiddleware(req);
  if (intlResponse) return intlResponse;
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
    "/",
    "/(el|en)/:path*",
  ],
};
