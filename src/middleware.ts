import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySessionTokenEdge } from "@/lib/edge-crypto";

const ALLOWED_ORIGINS = new Set(
  [
    "https://aadrit.space",
    "https://www.aadrit.space",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    process.env.ALLOWED_ORIGIN,
  ].filter((v): v is string => Boolean(v))
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionSecret = process.env.SESSION_SECRET;
  const isAdminUi = pathname.startsWith("/admin") && pathname !== "/admin/login";
  const isAdminApi = pathname.startsWith("/api/admin");

  // 1. Route & API Protection for Admin (/admin except /admin/login, and /api/admin/*)
  if (isAdminUi || isAdminApi) {
    const sessionCookie = request.cookies.get("session_token");
    const isValid =
      sessionCookie?.value && sessionSecret
        ? (await verifySessionTokenEdge(sessionCookie.value, sessionSecret)).valid
        : false;

    if (!isValid) {
      if (isAdminApi) {
        return NextResponse.json(
          { error: "Unauthorized access. Valid credentials required." },
          { status: 401 }
        );
      }

      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      const response = NextResponse.redirect(loginUrl);
      if (sessionCookie) {
        response.cookies.delete("session_token");
      }
      return response;
    }
  }

  // 2. Exact Origin Validation for API requests
  const origin = request.headers.get("origin");
  if (pathname.startsWith("/api") && origin && !ALLOWED_ORIGINS.has(origin)) {
    return NextResponse.json({ error: "CORS policy violation" }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static files, _next/static, _next/image, favicon
     */
    "/((?!_next/static|_next/image|favicon.ico|images/|sounds/|robots.txt|sitemap.xml).*)",
  ],
};
