import { defaultLocale, locales, type Locale } from "./config";

/**
 * URL publique d'une locale. Le français est servi sans préfixe (`/`, `/cv`),
 * les autres locales avec (`/en`, `/en/cv`).
 */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;

  if (locale === defaultLocale) {
    return clean === "" ? "/" : clean;
  }

  return `/${locale}${clean}`;
}

/** URL absolue, pour les canonicals, hreflang et données structurées. */
export function localeUrl(siteUrl: string, locale: Locale, path = "/"): string {
  const relative = localePath(locale, path);
  return relative === "/" ? siteUrl : `${siteUrl}${relative}`;
}

/** Retire le préfixe de locale : `/en/cv` et `/cv` renvoient tous deux `/cv`. */
export function pathWithoutLocale(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname || "/";
}
