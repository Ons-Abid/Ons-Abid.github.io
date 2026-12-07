export const LOCALES = ['en', 'fr'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

/** Le préfixe d'URL d'une locale. La locale par défaut vit à la racine. */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale}`
}

/**
 * Construit un chemin interne pour une locale.
 * basePath est toujours écrit sous sa forme canonique : '/', '/projects/', …
 */
export function localePath(locale: Locale, basePath: string): string {
  const clean = basePath === '/' ? '/' : `/${basePath.replace(/^\/|\/$/g, '')}/`
  const prefix = localePrefix(locale)
  return prefix === '' ? clean : `${prefix}${clean === '/' ? '/' : clean}`
}

/** URL absolue, nécessaire pour canonical, hreflang, OG et le sitemap. */
export function localeUrl(locale: Locale, basePath: string, site: URL | string): string {
  return new URL(localePath(locale, basePath), site).toString()
}

/** Les alternates réciproques d'une page, pour les balises hreflang. */
export function alternates(basePath: string, site: URL | string) {
  return LOCALES.map((locale) => ({
    locale,
    hreflang: locale,
    href: localeUrl(locale, basePath, site),
  }))
}

/** Déduit la locale depuis l'URL rendue. */
export function localeFromPath(pathname: string): Locale {
  return pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en'
}

/**
 * Retire le préfixe de locale d'un chemin rendu pour retrouver le basePath
 * canonique — c'est lui qui relie les deux versions d'une même page.
 */
export function basePathOf(pathname: string): string {
  const withoutLocale = pathname.replace(/^\/fr(?=\/|$)/, '')
  if (withoutLocale === '' || withoutLocale === '/') return '/'
  return `/${withoutLocale.replace(/^\/|\/$/g, '')}/`
}

export const HTML_LANG: Record<Locale, string> = { en: 'en', fr: 'fr' }
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', fr: 'fr_FR' }
