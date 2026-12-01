import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App.jsx'
import { allRoutes, localeInfo } from './i18n/locales'
import { headFor } from './seo/head'

export { allRoutes }

export function render(route) {
  return {
    html: renderToString(
      <StrictMode>
        <App url={route.path} />
      </StrictMode>,
    ),
    head: headFor(route.locale, route.page),
    lang: route.locale,
    dir: localeInfo[route.locale].dir,
  }
}
