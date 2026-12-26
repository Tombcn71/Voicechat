import { NextResponse } from "next/server";
import { buildConfig } from "@/lib/demo/claude";
import { clientIp, rateLimit } from "@/lib/demo/rate-limit";
import { publishDemo } from "@/lib/demo/publish";
import { FetchError, normalizeUrl } from "@/lib/demo/safe-fetch";
import { scrapeSite } from "@/lib/demo/scrape";
import { captureFoldIn, openBrowser, renderPagesIn } from "@/lib/demo/screenshot";

export const maxDuration = 180;

const fail = (error: "invalid" | "fetch" | "rate" | "server", status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!rateLimit(`setup:${clientIp(request)}`, 60)) return fail("rate", 429);

  const body = (await request.json().catch(() => null)) as { url?: unknown; lang?: unknown } | null;
  const lang = typeof body?.lang === "string" ? body.lang.slice(0, 5) : "nl";
  const url = typeof body?.url === "string" ? normalizeUrl(body.url) : null;
  if (!url) return fail("invalid", 400);

  const timings: string[] = [];
  const log = (m: string) => {
    timings.push(m);
    console.log("demo", m);
  };

  // One browser does the reading: screenshot of the home page, then every page we need, the way a visitor
  // sees them (JavaScript menus, bot protection and cookie walls included). Plain requests are only the
  // way out when no browser can be started.
  let site: Awaited<ReturnType<typeof scrapeSite>> | null = null;
  let fold: Awaited<ReturnType<typeof captureFoldIn>> = null;
  const browser = await openBrowser(log);
  if (browser) {
    try {
      // Generous cap: only a site that never loads gets a demo without screenshot.
      fold = await Promise.race([captureFoldIn(browser, url, log), new Promise<null>((resolve) => setTimeout(() => resolve(null), 100000))]);
      const preloaded = fold?.html ? { url: new URL(fold.finalUrl), html: fold.html } : undefined;
      site = await scrapeSite(url, preloaded, (urls) => renderPagesIn(browser, urls, log)).catch((e: unknown) => {
        console.error("demo scrape (browser) failed", e);
        return null;
      });
    } finally {
      await browser.close().catch(() => {});
    }
  }
  if (!site || site.knowledge.length < 200) {
    const plain = await scrapeSite(url).catch((e: unknown) => e as Error);
    if (!(plain instanceof Error) && (!site || plain.knowledge.length > site.knowledge.length)) site = plain;
    else if (plain instanceof Error && !site && !(plain instanceof FetchError)) console.error("demo scrape failed", plain);
  }
  if (site && site.blocked > 0) console.warn(`demo: ${site.blocked} linked page(s) could not be read for ${url.hostname}`);
  if (!site) return fail("fetch", 422);
  if (site.knowledge.length < 80) return fail("fetch", 422);

  try {
    const config = await buildConfig(site);
    const data = {
      site: {
        url: site.url,
        name: config.name,
        headline: site.headline,
        subhead: site.subhead,
        heroImage: site.heroImage,
        logo: site.logo,
      },
      screenshot: fold?.image ?? null,
      screenshotMobile: fold?.mobile ?? null,
      brand: fold?.brand ?? null,
      knowledge: site.knowledge,
      greeting: config.greeting,
      quickReplies: config.quickReplies,
    };
    // The short link is created right away, so it can be shown (and copied) on the demo page.
    const shared = await publishDemo(data, lang, new URL(request.url).origin);
    return NextResponse.json({ ...data, id: shared?.id, shareUrl: shared?.url, ...(body && (body as { debug?: unknown }).debug ? { timings } : {}) });
  } catch (e) {
    console.error("demo config failed", e);
    return fail("server", 502);
  }
}
