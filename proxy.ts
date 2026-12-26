import { NextResponse, type NextRequest } from "next/server";
import { clerkMiddleware } from "@clerk/nextjs/server";

// Dutch is the default language and has no prefix in its address (/prijzen).
// English keeps /en. Internally every page lives under /[lang], so Dutch is rewritten to /nl.
// Clerk runs first on every request: the dashboard is for signed-in users only.
const defaultLocale = "nl";

// Without Clerk keys (a fresh checkout) the site still runs; only the dashboard stays closed.
const clerkReady = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);

type Auth = () => Promise<{ userId: string | null }>;

async function handle(auth: Auth, request: NextRequest) {
  const { pathname } = request.nextUrl;

  // API routes (Stripe, chat, ...) get Clerk's session but no language handling.
  if (pathname.startsWith("/api")) return NextResponse.next();

  const first = pathname.split("/")[1];

  // /nl/prijzen -> /prijzen
  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url);
  }

  const english = first === "en";
  const path = english ? pathname.slice(3) || "/" : pathname;
  if (path === "/dashboard" || path.startsWith("/dashboard/")) {
    const { userId } = await auth();
    if (!userId) {
      const signUp = request.nextUrl.clone();
      signUp.pathname = `${english ? "/en" : ""}/aanmelden`;
      signUp.search = "";
      signUp.searchParams.set("redirect_url", request.nextUrl.pathname + request.nextUrl.search);
      return NextResponse.redirect(signUp);
    }
  }

  if (english) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export default clerkReady
  ? clerkMiddleware((auth, request) => handle(auth, request))
  : (request: NextRequest) => handle(async () => ({ userId: null }), request);

export const config = {
  // Not for Next's own files, the short demo links (/d/...), the embedded widget (/embed/...) and files with an extension; the API does get Clerk.
  matcher: ["/((?!_next|d/|embed/|.*\\..*).*)", "/(api|trpc)(.*)"],
};
