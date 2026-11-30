// Inlines the server-rendered page into dist/index.html so first paint and
// link-preview crawlers don't wait for the JS bundle.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const ssrEntry = pathToFileURL('dist-ssr/entry-server.js').href
const { render } = await import(ssrEntry)

const file = 'dist/index.html'
const html = readFileSync(file, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker))
  throw new Error(`prerender: ${marker} not found in ${file}`)
writeFileSync(file, html.replace(marker, `<div id="root">${render()}</div>`))
rmSync('dist-ssr', { recursive: true, force: true })
console.log('prerender: wrote', file)
