import dayjs from "dayjs";
import { type Locale } from "@/lib/i18n/config";
// Register the month names of the languages other than English.
import "dayjs/locale/es";
import "dayjs/locale/fr";

/** Day, month in full and year, written as each language writes it. */
const LONG_DATE_FORMATS: Record<Locale, string> = {
  en: "D MMMM YYYY",
  fr: "D MMMM YYYY",
  es: "D [de] MMMM [de] YYYY",
};

/** `2026-10-17` → "17 October 2026", "17 octobre 2026", "17 de octubre de 2026". */
export const formatLongDate = (date: string, locale: Locale) =>
  dayjs(date).locale(locale).format(LONG_DATE_FORMATS[locale]);
