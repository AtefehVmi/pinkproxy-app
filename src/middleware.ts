import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import "server-only";
import { ROUTES } from "./constants/routes";

export async function middleware(request: NextRequest) {
  if (process.env.NODE_ENV === "development") {
    return;
  }
  const { pathname } = request.nextUrl;

  const PUBLIC_ROUTES = [
    ROUTES.SIGN_IN,
    ROUTES.SIGN_UP,
    ROUTES.ACTIVATION,
    ROUTES.FORGOT_PASSWORD,
    ROUTES.RESET_PASSWORD,
  ] as string[];

  const isProtectedRoute = Object.entries(ROUTES).some(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ([_, route]) => route === pathname && !PUBLIC_ROUTES.includes(pathname)
  );

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  console.log(`${pathname}, ${isPublicRoute}, ${isProtectedRoute}`);

  const hasCookie = (await cookies()).get("DigiSessionId");

  // redirect from login to dashboard if user authenticated
  if (!isProtectedRoute && isPublicRoute && hasCookie) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, request.url));
  }

  // redirect from dashboard to login if user unauthenticated
  if (isProtectedRoute && !hasCookie) {
    return NextResponse.redirect(new URL(ROUTES.SIGN_IN, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
