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

test('links resolve and external ones open safely', async ({ page }) => {
  await page.goto('/')
  const links = await page.$$eval('a[href]', (as) =>
    as.map((a) => ({
      text: (a.textContent || a.getAttribute('aria-label') || '').trim(),
      href: a.getAttribute('href'),
      target: a.getAttribute('target'),
      rel: a.getAttribute('rel') || '',
    })),
  )
  const problems = []
  for (const l of links) {
    if (l.href === '#' || l.href === '#!')
      problems.push(`${l.text}: dead '${l.href}' link`)
    else if (l.href.startsWith('#')) {
      const exists = await page.locator(l.href).count()
      if (!exists) problems.push(`${l.text}: ${l.href} has no matching id`)
    } else if (/^https?:\/\//.test(l.href)) {
      if (l.target !== '_blank' || !/\bnoopener\b/.test(l.rel))
        problems.push(`${l.text}: external ${l.href} lacks target/rel`)
    } else if (!/^(\/|mailto:|tel:)/.test(l.href))
      problems.push(`${l.text}: unexpected href ${l.href}`)
  }
  expect(problems).toEqual([])
})

test('mobile menu link closes the menu and scrolls to its section', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open main menu' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'من نحن' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('#about')).toBeInViewport()
})

test('copy-link button copies the canonical campaign URL', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.getByRole('button', { name: 'انسخ رابط الحملة' }).click()
  await expect(page.getByRole('status')).toHaveText('تم نسخ الرابط')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'https://athar.ghaytcharity.com/',
  )
})

test('campaign video plays after tapping play', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'شغّل فيديو الحملة' }).click()
  const video = page.locator('#campaign video')
  await expect
    .poll(() => video.evaluate((v) => v.readyState >= 2 && !v.error))
    .toBe(true)
  expect(await video.evaluate((v) => Math.round(v.duration))).toBe(70)
})
