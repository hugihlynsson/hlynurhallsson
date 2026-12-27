import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Only on by default in the App Router
  reactStrictMode: true,
  images: {
    // Images are shown at most 848px wide, see components/picture.tsx. Most
    // originals are smaller than that, and are the same file at every width.
    deviceSizes: [640, 1080, 1696],
    // 31 days. A replaced image needs a new file name to show up before that.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async redirects() {
    return [
      // The page used to be misspelled. Has to come before the .html rule.
      {
        source: '/catalouges{.html}?',
        destination: '/catalogues',
        permanent: true,
      },
      // Support the .html URLs of the old site
      { source: '/index.html', destination: '/', permanent: true },
      // e.g. /projects-biginjapan.html -> /projects/biginjapan
      {
        source: '/projects-:slug.html',
        destination: '/projects/:slug',
        permanent: true,
      },
      // e.g. /cv.html -> /cv, /works/1.html -> /works/1
      { source: '/:path*.html', destination: '/:path*', permanent: true },
    ]
  },
}

export default nextConfig
