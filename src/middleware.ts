import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale } from "@/lib/i18n/config";
import { verifySessionFromCookieValue } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    const cookie = request.cookies.get("sa7ti_admin")?.value;
    const valid = await verifySessionFromCookieValue(cookie);
    if (!valid) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  if (pathname === "/") {
    const acceptLanguage = request.headers.get("accept-language") || "";
    let preferred = defaultLocale;

    for (const locale of locales) {
      if (acceptLanguage.includes(locale)) {
        preferred = locale;
        break;
      }
    }

    return NextResponse.redirect(new URL(`/${preferred}`, request.url));
  }

  const segment = pathname.split("/")[1];
  if (!locales.includes(segment as typeof locales[number])) {
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${pathname}`, request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
