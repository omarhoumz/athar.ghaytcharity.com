import { LocaleContext } from './locale-context'
import { localeInfo, pathFor } from './locales'
import { messages } from './messages'

export function LocaleProvider({ locale, page, children }) {
  const value = {
    locale,
    page,
    t: messages[locale],
    dir: localeInfo[locale].dir,
    // Number formatting per locale (Latin digits everywhere)
    n: (x) => x.toLocaleString(localeInfo[locale].number),
    // Link to a page (optionally a section on it) in the current locale
    href: (target = 'home', hash = '') => `${pathFor(locale, target)}${hash}`,
  }
  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}
