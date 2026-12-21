import { chromium, type Page } from "playwright-core";
import { assertPublicUrl } from "./safe-fetch";

export type Fold = { image: string; brand: string | null; html: string; finalUrl: string };

const COOKIE_CSS = `
  [id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[id*="gdpr" i],[class*="gdpr" i],
  [id*="cmp" i][role="dialog"],[class*="onetrust" i],[id*="onetrust" i],[id*="CybotCookiebot" i],[class*="cc-window" i],
  [aria-label*="cookie" i],[class*="chat-widget" i],[id*="tidio" i],[id*="intercom" i],[class*="crisp" i]
  { display: none !important; }
  html, body { overflow: hidden !important; }
`;

const ACCEPT = /^(aceptar( todo(s)?| cookies)?|acepto|aceptar y cerrar|accept( all| cookies)?|i agree|agree|allow all|akkoord|alles accepteren|accepteren|entendido|de acuerdo|ok)$/i;

/** Plain JS run inside the page (kept as a string so no transpiler helpers leak in): finds the most prominent
 *  saturated colour in the viewport; CTA buttons weigh more. */
const FIND_BRAND_COLOR = `(() => {
  const vw = innerWidth, vh = innerHeight;
  const tally = new Map();
  const ctaTally = new Map();
  const parse = (s) => {
    const m = s.match(/rgba?\\(([^)]+)\\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  for (const el of Array.from(document.querySelectorAll("body *"))) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh || rect.width < 24 || rect.height < 14) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const bg = parse(cs.backgroundColor);
    if (!bg || bg.a < 0.7) continue;
    const max = Math.max(bg.r, bg.g, bg.b), min = Math.min(bg.r, bg.g, bg.b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const lum = (0.2126 * bg.r + 0.7152 * bg.g + 0.0722 * bg.b) / 255;
    const isCta = el.matches("a,button,[class*=btn],[class*=button],[role=button]");
    const area = Math.min(rect.width * rect.height, vw * vh * 0.25);
    if (isCta && lum < 0.92) {
      const k = [bg.r, bg.g, bg.b].map((v) => Math.round(v / 6) * 6).join(",");
      ctaTally.set(k, (ctaTally.get(k) || 0) + area);
    }
    if (sat < 0.3 || lum < 0.1 || lum > 0.86) continue;
    const key = [bg.r, bg.g, bg.b].map((v) => Math.round(v / 6) * 6).join(",");
    tally.set(key, (tally.get(key) || 0) + Math.sqrt(area) * (isCta ? 6 : 1) * (0.5 + sat));
  }
  let best = null, score = 0;
  for (const [key, value] of tally) if (value > score) { score = value; best = key; }
  if (!best) for (const [key, value] of ctaTally) if (value > score) { score = value; best = key; }
  if (best) {
    const c = best.split(",").map((v) => Math.min(255, Number(v)));
    return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  const v = meta && meta.getAttribute("content");
  return v && /^#[0-9a-f]{6}$/i.test(v) ? v : null;
})()`;

async function dismissBanners(page: Page) {
  try {
    await page.getByRole("button", { name: ACCEPT }).first().click({ timeout: 900 });
    await page.waitForTimeout(400);
  } catch {
    // no banner to accept
  }
  await page.addStyleTag({ content: COOKIE_CSS }).catch(() => {});
}

/** Screenshot of the page above the fold plus its brand colour. Returns null when no browser is available. */
export async function captureFold(url: URL, width: number, height: number): Promise<Fold | null> {
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
  } catch {
    return null;
  }
  try {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      locale: "es-ES",
      serviceWorkers: "block",
    });
    const checked = new Map<string, Promise<boolean>>();
    await context.route("**/*", async (route) => {
      const target = new URL(route.request().url());
      if (target.protocol === "data:" || target.protocol === "blob:") return route.continue();
      let ok = checked.get(target.hostname);
      if (!ok) {
        ok = assertPublicUrl(target).then(
          () => true,
          () => false,
        );
        checked.set(target.hostname, ok);
      }
      return (await ok) ? route.continue() : route.abort();
    });
    const page = await context.newPage();
    await page.goto(url.toString(), { waitUntil: "domcontentloaded", timeout: 10000 });
    await page.waitForLoadState("networkidle", { timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(600);
    await dismissBanners(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const brand = await page.evaluate<string | null>(FIND_BRAND_COLOR).catch(() => null);
    const buffer = await page.screenshot({ type: "jpeg", quality: 82 });
    const html = (await page.content()).slice(0, 1_500_000);
    return { image: `data:image/jpeg;base64,${buffer.toString("base64")}`, brand, html, finalUrl: page.url() };
  } catch (e) {
    console.error("fold capture failed", e);
    return null;
  } finally {
    await browser.close().catch(() => {});
  }
}
