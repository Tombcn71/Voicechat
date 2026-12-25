import { en } from "./en";
import { nl, type Dict } from "./nl";

export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";

export const localeLabels: Record<Locale, string> = { nl: "NL", en: "EN" };
export const speechLocales: Record<Locale, string> = { nl: "nl-NL", en: "en-US" };

const dictionaries: Record<Locale, Dict> = { nl, en };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale): Dict => dictionaries[locale];
export type { Dict };
