import { type Locale } from "@/lib/i18n/config";
import en, { type Dictionary } from "@/locales/en";
import es from "@/locales/es";
import fr from "@/locales/fr";

/**
 * Every dictionary, read directly rather than through the request: for what is built
 * outside a page (sharing images, the feed, the structured data) and for the tests.
 * Pages read theirs with `getDictionary()`, which loads one language only.
 */
export const DICTIONARIES: Record<Locale, Dictionary> = { en, fr, es };
