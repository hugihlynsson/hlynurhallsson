// Writes public/sitemap.xml from the pages that `next build` prerendered.
// Runs as postbuild. An app/sitemap.ts would do the same, but having an app
// directory adds the App Router runtime (~40 KB gzipped) to every page.
import { readFileSync, writeFileSync } from 'node:fs'

import { siteUrl } from '../lib/site'

const { routes } = JSON.parse(
  readFileSync('.next/prerender-manifest.json', 'utf8')
)
const paths = Object.keys(routes)
  .filter((path) => !path.startsWith('/_') && !/^\/\d{3}$/.test(path))
  .sort()

writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')}
</urlset>
`
)

console.log(`Wrote ${paths.length} URLs to public/sitemap.xml`)
