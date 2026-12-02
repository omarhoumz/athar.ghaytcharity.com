import { useLocale } from '../../i18n/locale-context'
import { LOCALES, localeInfo, pathFor } from '../../i18n/locales'
import { cn } from '../../utils/cn'

// Links to the same page in each language.
export function LangSwitch({ className }) {
  const { locale, page, t } = useLocale()
  return (
    <nav
      aria-label={t.languages}
      className={cn('flex flex-wrap items-center gap-1', className)}
    >
      {LOCALES.map((l) => (
        <a
          key={l}
          href={pathFor(l, page)}
          lang={l}
          hrefLang={l}
          aria-current={l === locale ? 'true' : undefined}
          className={cn(
            'inline-flex min-h-8 items-center rounded-full px-3 text-sm font-semibold',
            l === locale
              ? 'bg-blue-50 text-blue-800'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
          )}
        >
          {localeInfo[l].label}
        </a>
      ))}
    </nav>
  )
}
