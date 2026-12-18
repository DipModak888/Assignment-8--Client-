import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Next.js 16 "proxy" (formerly middleware). Cookie check only, so a signed-in
// user is never bounced to /signin when reloading a private route.
export function proxy(req: NextRequest) {
  const hasSession = Boolean(getSessionCookie(req));
  const { pathname, search } = req.nextUrl;

  if (!hasSession && (pathname.startsWith("/dashboard") || pathname.startsWith("/upcoming-events/"))) {
    const url = new URL("/signin", req.url);
    url.searchParams.set("redirect", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }
  if (hasSession && (pathname === "/signin" || pathname === "/signup")) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/upcoming-events/:path+", "/signin", "/signup"],
};