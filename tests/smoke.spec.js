import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('built page loads every asset without errors', async ({ page }) => {
  const failed = []
  const consoleErrors = []
  page.on('requestfailed', (r) =>
    failed.push(`${r.url()} ${r.failure()?.errorText}`),
  )
  page.on('response', (r) => {
    if (r.status() >= 400) failed.push(`${r.url()} ${r.status()}`)
    // SPA fallback answers missing assets with index.html + 200; catch that too.
    const isDocument = r.request().resourceType() === 'document'
    if (!isDocument && r.headers()['content-type']?.includes('text/html'))
      failed.push(`${r.url()} served HTML`)
  })
  page.on(
    'console',
    (m) => m.type() === 'error' && consoleErrors.push(m.text()),
  )
  page.on('pageerror', (e) => consoleErrors.push(e.message))

  await page.goto('/', { waitUntil: 'networkidle' })
  // Scroll so lazy assets below the fold are requested too.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)

  expect(failed).toEqual([])
  expect(consoleErrors).toEqual([])
  const loadedFonts = await page.evaluate(() =>
    [...document.fonts]
      .filter((f) => f.status === 'loaded')
      .map((f) => `${f.family} ${f.weight}`),
  )
  expect(loadedFonts.some((f) => f.includes('LamaSans'))).toBe(true)
})

test('no serious accessibility violations', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const { violations } = await new AxeBuilder({ page }).analyze()
  const serious = violations
    .filter((v) => ['serious', 'critical'].includes(v.impact))
    .map((v) => `${v.id}: ${v.nodes.length} nodes — ${v.help}`)
  expect(serious).toEqual([])
})
