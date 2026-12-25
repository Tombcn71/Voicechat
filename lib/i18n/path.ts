import { defaultLocale } from "./index";

/**
 * Address of a page. The default language (Dutch) has no prefix: /prijzen.
 * Other languages keep theirs: /en/prijzen. "#anchor" and "?query" are accepted too.
 */
export function localePath(lang: string, path = ""): string {
  const rest = path === "/" ? "" : path;
  if (lang === defaultLocale) return rest.startsWith("/") ? rest : `/${rest}`;
  return `/${lang}${rest}`;
}
