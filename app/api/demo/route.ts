import { NextResponse } from "next/server";
import { buildConfig } from "@/lib/demo/claude";
import { clientIp, rateLimit } from "@/lib/demo/rate-limit";
import { FetchError, normalizeUrl } from "@/lib/demo/safe-fetch";
import { scrapeSite } from "@/lib/demo/scrape";
import { captureFold } from "@/lib/demo/screenshot";

export const maxDuration = 60;

const fail = (error: "invalid" | "fetch" | "rate" | "server", status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!rateLimit(`setup:${clientIp(request)}`, 12)) return fail("rate", 429);

  const body = (await request.json().catch(() => null)) as { url?: unknown; viewport?: { w?: unknown; h?: unknown } } | null;
  const url = typeof body?.url === "string" ? normalizeUrl(body.url) : null;
  if (!url) return fail("invalid", 400);

  const clamp = (v: unknown, min: number, max: number, fallback: number) =>
    typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : fallback;
  const width = clamp(body?.viewport?.w, 360, 1920, 1440);
  const height = clamp(body?.viewport?.h, 500, 1200, 900);

  const [scraped, fold] = await Promise.all([
    scrapeSite(url).catch((e: unknown) => e as Error),
    captureFold(url, width, height),
  ]);
  let site = scraped instanceof Error ? null : scraped;

  // Plain fetch blocked (bot protection) or the text is loaded by JavaScript: use the page the browser rendered.
  if ((!site || site.knowledge.length < 200) && fold?.html) {
    try {
      site = await scrapeSite(url, { url: new URL(fold.finalUrl), html: fold.html });
    } catch (e) {
      console.error("demo scrape (rendered) failed", e);
    }
  }
  if (!site) {
    if (!(scraped instanceof FetchError)) console.error("demo scrape failed", scraped);
    return fail("fetch", 422);
  }
  if (site.knowledge.length < 80) return fail("fetch", 422);

  try {
    const config = await buildConfig(site);
    return NextResponse.json({
      site: {
        url: site.url,
        name: config.name,
        headline: site.headline,
        subhead: site.subhead,
        heroImage: site.heroImage,
        logo: site.logo,
      },
      screenshot: fold?.image ?? null,
      brand: fold?.brand ?? null,
      knowledge: site.knowledge,
      greeting: config.greeting,
      quickReplies: config.quickReplies,
    });
  } catch (e) {
    console.error("demo config failed", e);
    return fail("server", 502);
  }
}
