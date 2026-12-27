import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Only on by default in the App Router
  reactStrictMode: true,
  async redirects() {
    return [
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
