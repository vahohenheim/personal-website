export const LOCALES = ["en", "fr", "es"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Remembers the language picked in the header, read by `proxy.ts` on the next visit. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Order of the language links of the header: French first, the language the site is written in. */
export const LOCALE_LINK_ORDER: readonly Locale[] = ["fr", "en", "es"];

export const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  es: "es_ES",
};

/**
 * Name of each language in that language, read by the language links of the header: the
 * link to a version is announced in the language of that version, whatever the page.
 */
export const LOCALE_LINK_LABELS: Record<Locale, string> = {
  en: "English version",
  fr: "Version française",
  es: "Versión en español",
};

export const hasLocale = (value: string | undefined): value is Locale =>
  LOCALES.includes(value as Locale);
