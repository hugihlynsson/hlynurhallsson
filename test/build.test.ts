// Checks the output of `npm run build` by serving it and visiting every page.
import assert from 'node:assert/strict'
import { spawn, type ChildProcess } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { createServer, type AddressInfo } from 'node:net'
import { after, before, test } from 'node:test'

import { siteUrl } from '../lib/site'

let server: ChildProcess
let origin: string

const freePort = () =>
  new Promise<number>((resolve, reject) => {
    const probe = createServer()
    probe.on('error', reject)
    probe.listen(0, () => {
      const { port } = probe.address() as AddressInfo
      probe.close(() => resolve(port))
    })
  })

before(async () => {
  assert.ok(existsSync('.next/BUILD_ID'), 'Run `npm run build` first')

  const port = await freePort()
  origin = `http://localhost:${port}`
  server = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '-p', String(port)],
    { stdio: ['ignore', 'ignore', 'inherit'] }
  )

  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) break
    try {
      await fetch(origin)
      return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200))
    }
  }
  throw new Error('The server did not start')
})

after(() => {
  server?.kill()
})

const sitemapPaths = () =>
  [
    ...readFileSync('public/sitemap.xml', 'utf8').matchAll(
      /<loc>([^<]+)<\/loc>/g
    ),
  ].map(([, url]) => {
    assert.ok(url.startsWith(siteUrl), url)
    return url.slice(siteUrl.length)
  })

test('pages have a heading, metadata and working links', async () => {
  const paths = sitemapPaths()
  assert.ok(paths.length > 0, 'The sitemap is empty')

  const links = new Map<string, string>()

  for (const path of paths) {
    const response = await fetch(origin + path)
    assert.equal(response.status, 200, path)
    const html = await response.text()

    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `<h1> count on ${path}`)
    assert.ok(/<title[^>]*>[^<]+<\/title>/.test(html), `Title on ${path}`)
    assert.ok(
      /<meta name="description" content="[^"]+"/.test(html),
      `Description on ${path}`
    )
    assert.ok(
      html.includes(`<link rel="canonical" href="${siteUrl}${path}"`),
      `Canonical URL on ${path}`
    )

    assert.doesNotMatch(html, /<script[\s>]/i, `JavaScript on ${path}`)

    for (const [nav] of html.matchAll(/<nav[^>]*>/g))
      assert.match(nav, / aria-label="[^"]+"/, `Unnamed <nav> on ${path}`)

    for (const [link] of html.matchAll(/<a [^>]*aria-current="page"[^>]*>/g))
      assert.ok(link.includes(` href="${path}"`), `${link} on ${path}`)

    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#]*)/g))
      links.set(href, path)
  }

  for (const [href, path] of links)
    assert.ok(paths.includes(href), `Broken link to ${href} on ${path}`)
})

test('old URLs redirect to the current pages', async () => {
  const redirects = {
    '/index.html': '/',
    '/cv.html': '/cv',
    '/catalouges': '/catalogues',
    '/catalouges.html': '/catalogues',
    '/works/1.html': '/works/1',
    '/projects-biginjapan.html': '/projects/biginjapan',
  }

  for (const [from, to] of Object.entries(redirects)) {
    const response = await fetch(origin + from, { redirect: 'manual' })
    assert.equal(response.status, 308, from)
    const location = response.headers.get('location') ?? ''
    assert.equal(new URL(location, origin).pathname, to, from)
    assert.equal((await fetch(origin + to)).status, 200, to)
  }
})
