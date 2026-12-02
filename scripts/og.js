// Renders the link-preview images (1200×630, live and ended) for each language from
// scripts/og-photo.jpg, the campaign title and the share line, in the site font.
// Run after changing either: node scripts/og.js
import { readFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import ar from '../src/i18n/messages/ar.js'
import en from '../src/i18n/messages/en.js'
import fr from '../src/i18n/messages/fr.js'

const messages = { ar, en, fr }
const LOCALES = Object.keys(messages)
const dirOf = (locale) => (locale === 'ar' ? 'rtl' : 'ltr')

const font = (w) =>
  readFileSync(`public/fonts/lama/LamaSans-${w}.woff2`).toString('base64')
const photo = readFileSync('scripts/og-photo.jpg').toString('base64')

const page = (locale, ended) => {
  const t = messages[locale]
  return `<!doctype html><html lang="${locale}" dir="${dirOf(locale)}"><style>
@font-face{font-family:L;font-weight:400;src:url(data:font/woff2;base64,${font('Regular')})}
@font-face{font-family:L;font-weight:700;src:url(data:font/woff2;base64,${font('Bold')})}
*{margin:0}
body{width:1200px;height:630px;font-family:L;color:#fff;display:grid;place-items:center;text-align:center;
 background:linear-gradient(rgb(23 37 84/.35),rgb(23 37 84/.8)),url(data:image/jpeg;base64,${photo}) center/cover}
main{max-width:960px;display:grid;gap:28px;justify-items:center}
h1{font-size:84px;font-weight:700;line-height:1.15;text-wrap:balance}
p{font-size:36px;line-height:1.4;text-wrap:balance;opacity:.95}
span{font-size:28px;font-weight:700;background:#2563eb;border-radius:999px;padding:10px 32px}
</style><main><h1>${t.hero.title}</h1><p>${ended ? t.share.textEnded : t.share.text}</p>${ended ? '' : `<span>${t.cta}</span>`}</main></html>`
}

const browser = await chromium.launch({ headless: true })
try {
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const locale of LOCALES)
    for (const ended of [false, true]) {
      await tab.setContent(page(locale, ended))
      await tab.evaluate(() => document.fonts.ready)
      const name = locale === 'ar' ? 'og' : `og-${locale}`
      const file = `public/${name}${ended ? '-ended' : ''}.jpg`
      await tab.screenshot({ path: file, type: 'jpeg', quality: 85 })
      console.log(file)
    }
} finally {
  await browser.close()
}
