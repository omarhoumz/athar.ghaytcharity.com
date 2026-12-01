export const LOCALES = ['ar', 'en', 'fr']
export const DEFAULT_LOCALE = 'ar'
export const SITE = 'https://athar.ghaytcharity.com'

export const localeInfo = {
  ar: {
    dir: 'rtl',
    prefix: '',
    og: 'ar_MA',
    label: 'العربية',
    short: 'ع',
    number: 'en-US',
  },
  en: {
    dir: 'ltr',
    prefix: '/en',
    og: 'en_US',
    label: 'English',
    short: 'EN',
    number: 'en-US',
  },
  fr: {
    dir: 'ltr',
    prefix: '/fr',
    og: 'fr_FR',
    label: 'Français',
    short: 'FR',
    number: 'fr-FR',
  },
}

// Pages and their path (without locale prefix). Each is prerendered per locale.
export const PAGES = { home: '/', about: '/about/' }

export function pathFor(locale, page = 'home') {
  return `${localeInfo[locale].prefix}${PAGES[page]}`
}

export function resolvePath(pathname = '/') {
  const p = pathname.endsWith('/') ? pathname : `${pathname}/`
  const locale =
    LOCALES.find((l) => l !== DEFAULT_LOCALE && p.startsWith(`/${l}/`)) ??
    DEFAULT_LOCALE
  const rest = p.slice(localeInfo[locale].prefix.length) || '/'
  const page = Object.keys(PAGES).find((k) => PAGES[k] === rest) ?? 'home'
  return { locale, page }
}

export const allRoutes = LOCALES.flatMap((locale) =>
  Object.keys(PAGES).map((page) => ({
    locale,
    page,
    path: pathFor(locale, page),
  })),
)
