import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, locales } from "@/lib/i18n/config";

const prefixedLocales = locales.filter((locale) => locale !== defaultLocale);

// Les images de métadonnées sont servies sans extension (`/fr/opengraph-image?<hash>`) :
// le matcher ne les exclut donc pas, et les rediriger casserait les aperçus sociaux.
const METADATA_ROUTE = /\/(opengraph-image|twitter-image|icon|apple-icon)(\/|$)/;

/**
 * Le français est servi à la racine (`/`, `/cv`), les autres locales gardent un
 * préfixe (`/en/cv`).
 *
 * - `/en/...` → laissé passer, le segment `[locale]` correspond déjà.
 * - `/fr/...` → 308 vers l'URL sans préfixe (anciennes URLs du site précédent).
 * - le reste  → réécrit vers `/fr/...` sans changer l'URL visible.
 */
export default function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (METADATA_ROUTE.test(pathname)) {
    return NextResponse.next();
  }

  if (
    prefixedLocales.some(
      (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
    )
  ) {
    return NextResponse.next();
  }

  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const stripped = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(new URL(`${stripped}${search}`, request.url), 308);
  }

  const rewritten = request.nextUrl.clone();
  rewritten.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(rewritten);
}

export const config = {
  // Ignore les routes internes de Next, l'API et les fichiers avec extension.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
