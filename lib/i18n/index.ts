import type { Dict } from "./es";
import { nl } from "./nl";

export const locales = ["nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";

export const localeLabels: Record<Locale, string> = { nl: "NL" };
export const speechLocales: Record<Locale, string> = { nl: "nl-NL" };

const dictionaries: Record<Locale, Dict> = { nl };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale): Dict => dictionaries[locale];
export type { Dict };
