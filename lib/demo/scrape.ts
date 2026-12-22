import * as cheerio from "cheerio";
import { safeFetchHtml } from "./safe-fetch";

export type Site = {
  url: string;
  name: string;
  headline: string;
  subhead: string;
  heroImage?: string;
  logo?: string;
  knowledge: string;
  /** How many extra pages (besides the home page) were read. */
  pages: number;
};

// Pages worth reading besides the home page. Pricing pages weigh most: that is what visitors ask about first.
// Dutch, Spanish, English (+ a few German/French) keywords, matched against the link path and its text.
const PRICE_KEYWORDS = [
  "tarief", "tarieven", "prijs", "prijzen", "kosten", "pakket", "abonnement", "honorar",
  "tarifa", "precio", "planes", "pricing", "price", "rates", "fees", "cost", "packages", "plans",
  "preis", "tarif", "prix",
];
const PAGE_KEYWORDS = [
  "dienst", "diensten", "aanbod", "werkwijze", "aanpak", "over-ons", "over ons", "wie-zijn", "team", "contact", "afspraak",
  "offerte", "openingstijden", "veelgestelde", "vragen", "faq", "producten", "assortiment", "werk", "projecten",
  "servicio", "contacto", "nosotros", "sobre", "equipo", "autonomo", "autónomo", "empresa", "fiscal", "laboral",
  "contab", "cita", "pregunta", "presupuesto", "horario", "productos",
  "service", "services", "about", "appointment", "quote", "opening-hours", "products", "solutions", "how-it-works",
  "leistungen", "kontakt", "über uns", "prestations", "nous",
];
const MAX_PAGES = 6;
const MAX_PAGE_CHARS = 3200;
const MAX_KNOWLEDGE_CHARS = 16000;

const clean = (s: string) =>
  s
    .replace(/\s+/g, " ")
    .replace(/([.!?])(?=[A-ZÁÉÍÓÚÑÜ¿¡])/g, "$1 ")
    .trim();

function absolute(src: string | undefined, base: URL): string | undefined {
  if (!src) return undefined;
  try {
    const u = new URL(src, base);
    return u.protocol === "http:" || u.protocol === "https:" ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

function pageText($: cheerio.CheerioAPI): string {
  $("script,style,noscript,svg,iframe,nav,form,button,select").remove();
  const lines: string[] = [];
  $("h1,h2,h3,h4,p,li,td,th,address,dt,dd,blockquote").each((_, el) => {
    const text = clean($(el).text());
    if (text.length > 2 && lines[lines.length - 1] !== text) lines.push(text);
  });
  let text = lines.join("\n");
  if (text.length < 500) {
    // Pricing tables and cards are often plain divs/spans: take the visible text instead.
    const raw = $("main, body")
      .first()
      .find("div, span, section, article")
      .filter((_, el) => $(el).children().length === 0)
      .map((_, el) => clean($(el).text()))
      .get()
      .filter((t, i, all) => t.length > 1 && all[i - 1] !== t);
    if (raw.join("\n").length > text.length) text = raw.join("\n");
  }
  return text.slice(0, MAX_PAGE_CHARS);
}

function contacts($: cheerio.CheerioAPI): string[] {
  const out = new Set<string>();
  $('a[href^="tel:"]').each((_, a) => {
    out.add(`Teléfono: ${clean($(a).attr("href")!.slice(4))}`);
  });
  $('a[href^="mailto:"]').each((_, a) => {
    out.add(`Email: ${clean($(a).attr("href")!.slice(7).split("?")[0])}`);
  });
  return [...out].slice(0, 6);
}

function pickHero($: cheerio.CheerioAPI, base: URL): string | undefined {
  const og = $('meta[property="og:image"], meta[name="twitter:image"]').first().attr("content");
  const fromOg = absolute(og, base);
  if (fromOg) return fromOg;
  let found: string | undefined;
  $("header img, [class*=hero] img, [class*=banner] img, main img, section img").each((_, el) => {
    const src = $(el).attr("src") ?? $(el).attr("data-src");
    const hint = `${src} ${$(el).attr("class")} ${$(el).attr("alt")}`.toLowerCase();
    if (!src || /logo|icon|avatar|sprite|pixel|\.svg|\.gif|data:/.test(hint)) return;
    found = absolute(src, base);
    return false;
  });
  return found;
}

function pickLogo($: cheerio.CheerioAPI, base: URL): string | undefined {
  let logo: string | undefined;
  $("header img, nav img, a[class*=logo] img, img[class*=logo], img[alt*=logo i], img[src*=logo]").each((_, el) => {
    const src = $(el).attr("src") ?? $(el).attr("data-src");
    if (!src || src.startsWith("data:") || /sprite/.test(src)) return;
    logo = absolute(src, base);
    return false;
  });
  if (logo) return logo;
  const icon = $('link[rel="apple-touch-icon"], link[rel~="icon"]').first().attr("href");
  return absolute(icon, base) ?? absolute("/favicon.ico", base);
}

function pickName($: cheerio.CheerioAPI, host: string): string {
  const site = clean($('meta[property="og:site_name"]').attr("content") ?? "");
  if (site) return site.slice(0, 60);
  const title = clean($("title").first().text());
  const parts = title.split(/\s[|\-–—·]\s|\s[|\-–—·]|[|\-–—·]\s/).map(clean).filter(Boolean);
  const best = parts.sort((a, b) => a.length - b.length).find((p) => p.length >= 3) ?? host.replace(/^www\./, "");
  return best.slice(0, 60);
}

export function rankLinks($: cheerio.CheerioAPI, base: URL): URL[] {
  const seen = new Set<string>([base.toString()]);
  const scored: { url: URL; score: number }[] = [];
  $("a[href]").each((_, a) => {
    const href = $(a).attr("href");
    if (!href || /^(mailto|tel|javascript|#)/.test(href)) return;
    let url: URL;
    try {
      url = new URL(href, base);
    } catch {
      return;
    }
    // www.site.nl and site.nl are the same site
    const bare = (h: string) => h.replace(/^www\./, "");
    if (bare(url.host) !== bare(base.host) || /\.(pdf|jpg|jpeg|png|gif|zip|webp)$/i.test(url.pathname)) return;
    url.hash = "";
    url.search = "";
    const key = url.toString();
    if (seen.has(key)) return;
    seen.add(key);
    const hay = `${url.pathname} ${$(a).text()}`.toLowerCase();
    const score =
      PRICE_KEYWORDS.reduce((n, k) => n + (hay.includes(k) ? 4 : 0), 0) +
      PAGE_KEYWORDS.reduce((n, k) => n + (hay.includes(k) ? 1 : 0), 0);
    if (score > 0) scored.push({ url, score });
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, MAX_PAGES).map((s) => s.url);
}

export async function scrapeSite(start: URL, preloaded?: { url: URL; html: string }): Promise<Site> {
  const { url: base, html } = preloaded ?? (await safeFetchHtml(start));
  const $ = cheerio.load(html);

  const name = pickName($, base.hostname);
  const description = clean($('meta[name="description"], meta[property="og:description"]').first().attr("content") ?? "");
  const h1 = clean($("h1").first().text()).slice(0, 160);
  const subhead = description || clean($("h1").first().nextAll("p").first().text()).slice(0, 240);
  const heroImage = pickHero($, base);
  const logo = pickLogo($, base);
  const links = rankLinks($, base);
  const homeContacts = contacts($);

  const subPages = await Promise.all(
    links.map(async (link) => {
      try {
        const { html: h, url } = await safeFetchHtml(link, 6000);
        const $$ = cheerio.load(h);
        const title = clean($$("title").first().text());
        const c = contacts($$);
        return `## ${url.pathname}\n${title}\n${pageText($$)}\n${c.join("\n")}`;
      } catch {
        return "";
      }
    }),
  );

  const home = `## Página de inicio (${base.hostname})\n${clean($("title").first().text())}\n${description}\n${pageText($)}\n${homeContacts.join("\n")}`;
  const knowledge = [home, ...subPages].filter(Boolean).join("\n\n").slice(0, MAX_KNOWLEDGE_CHARS);

  return {
    pages: subPages.filter(Boolean).length,
    url: base.toString(),
    name,
    headline: h1 || name,
    subhead: subhead.slice(0, 240),
    heroImage,
    logo,
    knowledge,
  };
}
