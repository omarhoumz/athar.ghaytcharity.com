// <head> tags per locale and page. Injected by scripts/prerender.js between the
// <!--head:start--> / <!--head:end--> markers in index.html.
import { hasEnded } from '../data/campaign'
import { messages } from '../i18n/messages'
import { LOCALES, SITE, localeInfo, pathFor } from '../i18n/locales'

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function headFor(locale, page) {
  const t = messages[locale].meta
  const title = page === 'about' ? t.aboutTitle : t.title
  const ended = hasEnded()
  const description =
    page === 'about'
      ? t.aboutDescription
      : ended
        ? t.descriptionEnded
        : t.description
  const ogImage = `${locale === 'ar' ? 'og' : `og-${locale}`}${ended ? '-ended' : ''}.jpg`
  const url = `${SITE}${pathFor(locale, page)}`
  const alternates = LOCALES.map(
    (l) =>
      `<link rel="alternate" hreflang="${l}" href="${SITE}${pathFor(l, page)}" />`,
  )
  alternates.push(
    `<link rel="alternate" hreflang="x-default" href="${SITE}${pathFor('ar', page)}" />`,
  )

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: 'جمعية غيث الخيرية',
    legalName: 'جمعية غيث للأعمال الاجتماعية',
    alternateName: [
      'Ghayt Charity Association',
      'مبادرة أثر',
      'Athar Initiative',
    ],
    url: `${SITE}/`,
    logo: `${SITE}/logo.svg`,
    areaServed: 'Zagora, Morocco',
    sameAs: [
      'https://www.facebook.com/initiative.athar',
      'https://www.instagram.com/initiative.athar/',
      'https://www.linkedin.com/company/initiative-athar',
    ],
  }

  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${localeInfo[locale].og}" />`,
    ...LOCALES.filter((l) => l !== locale).map(
      (l) =>
        `<meta property="og:locale:alternate" content="${localeInfo[l].og}" />`,
    ),
    `<meta property="og:site_name" content="${esc(t.siteName)}" />`,
    `<meta property="og:title" content="${esc(page === 'about' ? t.aboutTitle : t.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    // Per-language image with the title baked in (scripts/og.js)
    `<meta property="og:image" content="${SITE}/${ogImage}" />`,
    `<meta property="og:image:alt" content="${esc(t.ogTitle)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  ]
  return tags.join('\n    ')
}
