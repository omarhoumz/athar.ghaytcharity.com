// Lighthouse on every route with its default mobile profile (mid-range phone,
// simulated slow 4G, 4× CPU slowdown). Fails when a category drops below its
// budget. Needs a server: BASE_URL, default the local preview on :4173.
//   yarn build && yarn preview --port 4173 & node scripts/lighthouse.js
import { chromium } from '@playwright/test'
import * as chromeLauncher from 'chrome-launcher'
import lighthouse from 'lighthouse'

const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const ROUTES = ['/', '/about/', '/en/', '/en/about/', '/fr/', '/fr/about/']
const BUDGET = {
  performance: 0.85, // simulated throttling scores vary a few points run to run
  accessibility: 1,
  'best-practices': 1,
  seo: 1,
}

// Playwright's bundled Chromium, so a local run doesn't open the user's Chrome;
// CI can point CHROME_PATH at the runner's Chrome instead.
const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH ?? chromium.executablePath(),
  chromeFlags: ['--headless=new'],
})
const failures = []
try {
  for (const route of ROUTES) {
    const { lhr } = await lighthouse(`${BASE}${route}`, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: Object.keys(BUDGET),
    })
    const scores = Object.fromEntries(
      Object.keys(BUDGET).map((c) => [c, lhr.categories[c].score]),
    )
    const lcp = lhr.audits['largest-contentful-paint'].displayValue
    console.log(route.padEnd(11), JSON.stringify(scores), 'LCP', lcp)
    for (const [c, min] of Object.entries(BUDGET))
      if (scores[c] < min) {
        const failed = Object.values(lhr.audits)
          .filter((a) => a.score !== null && a.score < 0.9)
          .filter((a) =>
            lhr.categories[c].auditRefs.some((r) => r.id === a.id && r.weight),
          )
          .map((a) => a.id)
        failures.push(`${route} ${c} ${scores[c]} < ${min}: ${failed}`)
      }
  }
} finally {
  chrome.kill()
}
if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}
