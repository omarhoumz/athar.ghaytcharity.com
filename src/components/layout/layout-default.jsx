import { useEffect } from 'react'
import { useLocale } from '../../i18n/locale-context'
import { Footer } from './footer'
import { Header } from './header'

export function LayoutDefault({ children }) {
  const { t, locale, dir, page } = useLocale()

  // Prerendered pages already have the right <html lang dir> and <title>; the
  // dev server serves one Arabic index.html for every path, so sync them here.
  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
    document.title = page === 'about' ? t.meta.aboutTitle : t.meta.title
  }, [locale, dir, page, t])

  return (
    <div style={{ '--header-height': '80px', '--footer-height': '100px' }}>
      <a
        href='#main'
        className='sr-only z-50 rounded-full bg-blue-600 font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:px-5 focus:py-2'
      >
        {t.skip}
      </a>

      <Header />

      <main
        id='main'
        className='min-h-[calc(100vh-var(--header-height)-var(--footer-height))]'
      >
        {children}
      </main>

      <Footer />
    </div>
  )
}
