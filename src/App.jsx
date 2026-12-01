import { AboutPage } from './feature/about'
import { Home } from './feature/home'
import { LocaleProvider } from './i18n/locale-provider'
import { resolvePath } from './i18n/locales'

const pages = { home: Home, about: AboutPage }

export function App({ url }) {
  const { locale, page } = resolvePath(url)
  const Page = pages[page]
  return (
    <LocaleProvider locale={locale} page={page}>
      <Page />
    </LocaleProvider>
  )
}
