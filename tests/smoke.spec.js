import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const SITE = 'https://athar.ghaytcharity.com'
const ROUTES = [
  { path: '/', lang: 'ar', dir: 'rtl' },
  { path: '/about/', lang: 'ar', dir: 'rtl' },
  { path: '/en/', lang: 'en', dir: 'ltr' },
  { path: '/en/about/', lang: 'en', dir: 'ltr' },
  { path: '/fr/', lang: 'fr', dir: 'ltr' },
  { path: '/fr/about/', lang: 'fr', dir: 'ltr' },
]
const HOMES = ROUTES.filter((r) => !r.path.includes('about'))

for (const route of ROUTES) {
  test.describe(route.path, () => {
    test('loads every asset without errors', async ({ page }) => {
      const failed = []
      const consoleErrors = []
      page.on('requestfailed', (r) =>
        failed.push(`${r.url()} ${r.failure()?.errorText}`),
      )
      page.on('response', (r) => {
        if (r.status() >= 400) failed.push(`${r.url()} ${r.status()}`)
        // A fallback that answers missing assets with HTML + 200 must fail too.
        const isDocument = r.request().resourceType() === 'document'
        if (!isDocument && r.headers()['content-type']?.includes('text/html'))
          failed.push(`${r.url()} served HTML`)
      })
      page.on(
        'console',
        (m) => m.type() === 'error' && consoleErrors.push(m.text()),
      )
      page.on('pageerror', (e) => consoleErrors.push(e.message))

      await page.goto(route.path, { waitUntil: 'networkidle' })
      // Scroll so lazy assets below the fold are requested too.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
      await page.waitForLoadState('networkidle')
      await page.evaluate(() => document.fonts.ready)

      expect(failed).toEqual([])
      expect(consoleErrors).toEqual([])
      const fonts = await page.evaluate(() =>
        [...document.fonts]
          .filter((f) => f.status === 'loaded')
          .map((f) => f.family),
      )
      expect(fonts).toContain('LamaSans')
    })

    test('has the right language, direction and alternates', async ({
      page,
    }) => {
      await page.goto(route.path)
      const head = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        canonical: document.querySelector('link[rel=canonical]')?.href,
        alternates: [
          ...document.querySelectorAll('link[rel=alternate][hreflang]'),
        ].map((l) => l.hreflang),
      }))
      expect(head).toEqual({
        lang: route.lang,
        dir: route.dir,
        canonical: `${SITE}${route.path}`,
        alternates: ['ar', 'en', 'fr', 'x-default'],
      })
    })

    test('no serious accessibility violations', async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'networkidle' })
      const { violations } = await new AxeBuilder({ page }).analyze()
      const serious = violations
        .filter((v) => ['serious', 'critical'].includes(v.impact))
        .map((v) => `${v.id}: ${v.nodes.length} nodes — ${v.help}`)
      expect(serious).toEqual([])
    })

    test('links resolve and external ones open safely', async ({ page }) => {
      await page.goto(route.path)
      const links = await page.$$eval('a[href]', (as) =>
        as.map((a) => ({
          text: (a.textContent || a.getAttribute('aria-label') || '').trim(),
          href: a.getAttribute('href'),
          target: a.getAttribute('target'),
          rel: a.getAttribute('rel') || '',
        })),
      )
      const known = new Set(ROUTES.map((r) => r.path))
      const problems = []
      for (const l of links) {
        if (l.href === '#' || l.href === '#!')
          problems.push(`${l.text}: dead '${l.href}' link`)
        else if (/^https?:\/\//.test(l.href)) {
          if (l.target !== '_blank' || !/\bnoopener\b/.test(l.rel))
            problems.push(`${l.text}: external ${l.href} lacks target/rel`)
        } else if (/^(mailto|tel):/.test(l.href)) continue
        else {
          const [path, hash] = l.href.split('#')
          if (path && !known.has(path))
            problems.push(`${l.text}: unknown page ${l.href}`)
          // A section on this same page must exist here
          if (
            hash &&
            (!path || path === route.path) &&
            !(await page.locator(`#${hash}`).count())
          )
            problems.push(`${l.text}: #${hash} has no matching id`)
        }
      }
      expect(problems).toEqual([])
    })

    test('tap targets are at least 24px and nothing overflows at 320px', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 640 })
      await page.goto(route.path)
      const report = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        small: [...document.querySelectorAll('a, button')]
          .filter((e) => {
            const r = e.getBoundingClientRect()
            // Visible (the hidden skip link is 1px), and not inside the closed menu
            return (
              r.width > 1 &&
              !e.closest('dialog:not([open])') &&
              (r.width < 24 || r.height < 24)
            )
          })
          .map((e) => (e.getAttribute('aria-label') || e.textContent).trim()),
      }))
      expect(report).toEqual({ overflow: 0, small: [] })
    })
  })
}

for (const home of HOMES) {
  test(`${home.path} campaign video in its language plays after tapping play`, async ({
    page,
  }) => {
    await page.goto(home.path)
    await page.locator('#campaign button').click()
    const video = page.locator('#campaign video')
    const src = await video.getAttribute('src')
    expect(src).toBe(
      home.lang === 'ar' ? '/campaign.mp4' : `/campaign-${home.lang}.mp4`,
    )
    // Generous timeout: against a deployed URL the first frame comes over the network.
    await expect
      .poll(() => video.evaluate((v) => v.readyState >= 2 && !v.error), {
        timeout: 15_000,
      })
      .toBe(true)
    expect(await video.evaluate((v) => Math.round(v.duration))).toBe(62)
  })
}

test('language switch goes to the same page in the other language', async ({
  page,
}) => {
  await page.goto('/about/')
  await page.locator('footer').getByRole('link', { name: 'Français' }).click()
  await expect(page).toHaveURL(/\/fr\/about\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
})

test('mobile menu link closes the menu and scrolls to its section', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'افتح القائمة' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'المشروع' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('#project')).toBeInViewport()
})

test('copy-link button copies the canonical URL of the page language', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  for (const [path, url, label] of [
    ['/', `${SITE}/`, 'انسخ رابط الحملة'],
    ['/fr/', `${SITE}/fr/`, 'Copier le lien de la campagne'],
  ]) {
    await page.goto(path)
    await page.getByRole('button', { name: label }).click()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(url)
  }
})

test('first Tab reaches a skip link that jumps to the content', async ({
  page,
}) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'انتقل إلى المحتوى' })
  await expect(skip).toBeFocused()
  await skip.press('Enter')
  await expect(page).toHaveURL(/#main$/)
})

test('hero keeps the same height in every language, so its image does not rescale', async ({
  page,
}) => {
  for (const viewport of [
    { width: 1280, height: 800 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport)
    const heights = []
    for (const home of HOMES) {
      await page.goto(home.path)
      heights.push(
        await page.locator('#top').evaluate((e) => Math.round(e.offsetHeight)),
      )
    }
    expect(
      new Set(heights).size,
      `${viewport.width}px: ${heights.join(', ')}`,
    ).toBe(1)
  }
})

// The countdown is computed in the browser from today's date in Morocco, so a
// frozen clock shows each state the page goes through. The visitor's own time
// zone must not shift the day.
for (const [now, timezoneId, expected] of [
  ['2026-12-02T12:00:00Z', 'Africa/Casablanca', '25 December · 23 days left'],
  ['2026-12-24T12:00:00Z', 'Africa/Casablanca', '25 December · 1 day left'],
  // Still the 24th in New York, already the 25th in Morocco
  ['2026-12-25T02:00:00Z', 'America/New_York', '25 December · Last day today'],
  [
    '2026-12-26T09:00:00Z',
    'Africa/Casablanca',
    'The campaign ended on 25 December. Thank you to everyone who gave',
  ],
]) {
  test(`deadline line at ${now} (${timezoneId})`, async ({ browser }) => {
    const page = await browser.newPage({ timezoneId })
    await page.clock.setFixedTime(new Date(now))
    await page.goto('/en/')
    await expect(
      page.locator('#donate p', { hasText: '25 December' }),
    ).toHaveText(
      expected.startsWith('The')
        ? expected
        : `The campaign runs until ${expected}`,
    )
    await page.close()
  })
}
