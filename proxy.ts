import { NextResponse, type NextRequest } from "next/server";

// Dutch is the default language and has no prefix in its address (/prijzen).
// English keeps /en. Internally every page lives under /[lang], so Dutch is rewritten to /nl.
const defaultLocale = "nl";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  // /nl/prijzen -> /prijzen
  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url);
  }
  if (first === "en") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Not for the API, Next's own files, the short demo links (/d/...) and files with an extension.
  matcher: ["/((?!api|_next|d/|.*\\..*).*)"],
};
