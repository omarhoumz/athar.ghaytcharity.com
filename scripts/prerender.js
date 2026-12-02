// Writes one static HTML file per locale and page (dist/, dist/en/, dist/fr/about/,
// ...) so first paint and link-preview crawlers don't wait for the JS bundle.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const { render, allRoutes } = await import(
  pathToFileURL('dist-ssr/entry-server.js').href
)

const template = readFileSync('dist/index.html', 'utf8')
const must = (cond, msg) => {
  if (!cond) throw new Error(`prerender: ${msg}`)
}
must(template.includes('<div id="root"></div>'), 'no #root marker')
must(
  /<!--head:start-->[\s\S]*<!--head:end-->/.test(template),
  'no head markers',
)
must(template.includes('<html lang="ar" dir="rtl">'), 'unexpected <html> tag')

for (const route of allRoutes) {
  const { html, head, lang, dir } = render(route)
  const out = template
    .replace('<html lang="ar" dir="rtl">', `<html lang="${lang}" dir="${dir}">`)
    .replace(/<!--head:start-->[\s\S]*<!--head:end-->/, head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  const file = join('dist', route.path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, out)
  console.log('prerender:', file)
}
rmSync('dist-ssr', { recursive: true, force: true })
