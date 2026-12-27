import Head from 'next/head'
import { ReactNode } from 'react'

import type { SizedImage } from '../lib/image'
import { siteName, siteUrl } from '../lib/site'
import Nav from './nav'

interface Props {
  /** Canonical path of the page, e.g. /works/1 */
  path: string
  title?: string
  description?: string
  image?: SizedImage
  /**
   * Set when the page renders its own <h1>. Otherwise the title is added as
   * one that is only visible to assistive technology.
   */
  hasOwnHeading?: boolean
  children: ReactNode
}

const Page = ({
  path,
  title,
  description = 'Hlynur Hallsson, visual artist in Akureyri and Berlin. Works, projects, exhibitions and publications.',
  image,
  hasOwnHeading = false,
  children,
}: Props) => {
  const fullTitle = title ? `${title} // ${siteName}` : siteName
  const url = siteUrl + path

  return (
    <main>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        {image && <meta property="og:image" content={siteUrl + image.src} />}
        {image && (
          <meta property="og:image:width" content={String(image.width)} />
        )}
        {image && (
          <meta property="og:image:height" content={String(image.height)} />
        )}
        <meta
          name="twitter:card"
          content={image ? 'summary_large_image' : 'summary'}
        />
      </Head>

      <Nav path={path} />

      {!hasOwnHeading && (
        <h1 className="visually-hidden">{title ?? 'Hlynur Hallsson'}</h1>
      )}

      {children}

      <style jsx>{`
        main {
          padding: 16px;
          max-width: 880px;
        }
      `}</style>
    </main>
  )
}

export default Page
