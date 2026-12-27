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

/** Structured data is the only kind of <script> that does not run. */
const assertNoJavaScript = (html: string, path: string) => {
  for (const script of html.toLowerCase().split('<script').slice(1))
    assert.ok(
      script.startsWith(' type="application/ld+json"'),
      `JavaScript on ${path}`
    )
}

/** The skip link comes first and leads past the navigation. */
const assertLandmarks = (html: string, path: string) => {
  assert.match(
    html,
    /^.*?<a href="#content"[^>]*>.*?<header>.*?<nav.*?<\/header>.*?<main id="content"/s,
    `Landmarks on ${path}`
  )
  assert.equal(html.match(/<main[\s>]/g)?.length, 1, `<main> count on ${path}`)
  assert.equal(
    html.match(/<a [^>]*>/)?.[0].includes('href="#content"'),
    true,
    `First link on ${path}`
  )
}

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

    assertNoJavaScript(html, path)
    assertLandmarks(html, path)

    // The data has no "<", see lib/structured-data.ts
    const data = html.match(/ type="application\/ld\+json"[^>]*>([^<]*)/)?.[1]
    if (path === '/' || path.startsWith('/works/'))
      assert.ok(data, `Structured data on ${path}`)
    if (data)
      assert.equal(JSON.parse(data)['@context'], 'https://schema.org', path)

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

test('the works page links to every work', async () => {
  const html = await (await fetch(`${origin}/works`)).text()
  const works = sitemapPaths().filter((path) => path.startsWith('/works/'))
  assert.ok(works.length > 0, 'There are no works')
  for (const path of works) assert.ok(html.includes(`href="${path}"`), path)
})

test('unknown URLs show an error page with navigation', async () => {
  for (const path of ['/unknown', '/works/unknown', '/projects/unknown']) {
    const response = await fetch(origin + path)
    assert.equal(response.status, 404, path)
    const html = await response.text()

    assertNoJavaScript(html, path)
    assertLandmarks(html, path)
    assert.match(html, /<h1[^>]*>Page not found<\/h1>/, path)
    assert.match(html, /<meta name="robots" content="noindex"/, path)
    assert.doesNotMatch(html, /<link rel="canonical"/, path)
  }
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
