import { IconCheck, IconChevronDown, IconWorld } from '@tabler/icons-react'
import { useEffect, useId, useRef, useState } from 'react'
import { useLocale } from '../../i18n/locale-context'
import { LOCALES, localeInfo, pathFor } from '../../i18n/locales'
import { cn } from '../../utils/cn'

// Disclosure button + list of links to the same page in each language.
export function LangDropdown({ className }) {
  const { locale, page, t } = useLocale()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const button = useRef(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (e) => !root.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={root}
      className={cn('relative', className)}
      // Close when keyboard focus leaves the widget
      onBlur={(e) => !root.current?.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={button}
        type='button'
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className='inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-gray-700 hover:bg-gray-100'
      >
        <IconWorld aria-hidden='true' className='size-5' />
        <span className='sr-only'>{t.languages}: </span>
        <span className='hidden sm:inline'>{localeInfo[locale].label}</span>
        <span className='sm:hidden' aria-hidden='true'>
          {localeInfo[locale].short}
        </span>
        <IconChevronDown
          aria-hidden='true'
          className={cn('size-4 transition-transform', open && 'rotate-180')}
        />
      </button>

      <ul
        id={listId}
        hidden={!open}
        className='absolute end-0 top-full z-20 mt-2 w-44 rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-gray-900/10'
      >
        {LOCALES.map((l) => (
          <li key={l}>
            <a
              href={pathFor(l, page)}
              lang={l}
              hrefLang={l}
              aria-current={l === locale ? 'true' : undefined}
              className={cn(
                'flex min-h-10 items-center justify-between gap-2 rounded-lg px-3 text-sm font-semibold',
                l === locale
                  ? 'bg-blue-50 text-blue-800'
                  : 'text-gray-700 hover:bg-gray-50',
              )}
            >
              {localeInfo[l].label}
              {l === locale && (
                <IconCheck aria-hidden='true' className='size-4' />
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
