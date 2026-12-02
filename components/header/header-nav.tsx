"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils/cn";

export type HeaderNavItem = { label: string; href: string };

/** Where a language link goes from a page without a version in that language. */
export type LanguageFallbacks = {
  /** Pages without a version in that language, and where to go instead. */
  paths: Record<string, string>;
  /** Where a post not listed in that language goes. */
  post: string;
  /** The posts listed in that language. Protected posts are never named here. */
  otherPosts: string[];
};

export type HeaderNavLanguage = {
  locale: Locale;
  /** Name of the version, written in its own language. */
  label: string;
  fallbacks: LanguageFallbacks;
};

type HeaderNavProps = {
  locale: Locale;
  items: HeaderNavItem[];
  /** Every language of the site, the current one included, in the order shown. */
  languages: HeaderNavLanguage[];
  languagesLabel: string;
  menuLabel: string;
};

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/** Read by proxy.ts, so that the next visit to "/" lands on the chosen language. */
const saveLocale = (locale: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
};

const linkClass = "no-underline hover:text-accent";

/** Header links. A client component only to know the current path. */
const HeaderNavComponent = ({
  locale,
  items,
  languages,
  languagesLabel,
  menuLabel,
}: HeaderNavProps) => {
  const pathname = usePathname();
  const isPost = new RegExp(`^/${locale}/posts/[^/]+/$`).test(pathname);

  /** The same page in another language, or its fallback when it has no version there. */
  const getPath = (target: Locale, fallbacks: LanguageFallbacks) => {
    const translated = pathname.replace(`/${locale}`, `/${target}`);

    return (
      fallbacks.paths[pathname] ??
      (isPost && !fallbacks.otherPosts.includes(translated) ? fallbacks.post : translated)
    );
  };

  return (
    <nav aria-label={menuLabel}>
      <ul className="flex list-none flex-wrap items-center gap-x-5 gap-y-2 type-label">
        {items.map((item) => {
          const isCurrent = pathname === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(linkClass, isCurrent ? "text-accent" : "text-text")}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
        <li>
          <ul
            aria-label={languagesLabel}
            className="flex list-none items-center gap-x-1.5 text-muted"
          >
            {languages.map((language, index) => (
              <li key={language.locale} className="flex items-center gap-x-1.5">
                {index > 0 && <span aria-hidden="true">·</span>}
                {language.locale === locale ? (
                  <span lang={language.locale} aria-current="true" className="text-text">
                    {language.locale}
                  </span>
                ) : (
                  <Link
                    href={getPath(language.locale, language.fallbacks)}
                    hrefLang={language.locale}
                    lang={language.locale}
                    // The accessible name keeps the visible code, then says where it goes.
                    aria-label={`${language.locale}, ${language.label}`}
                    className={cn(linkClass, "text-muted")}
                    onClick={() => {
                      saveLocale(language.locale);
                    }}
                  >
                    {language.locale}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </nav>
  );
};

export default HeaderNavComponent;
