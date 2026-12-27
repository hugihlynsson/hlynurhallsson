import Head from 'next/head'
import { ReactNode } from 'react'

import type { SizedImage } from '../lib/image'
import { siteName, siteUrl } from '../lib/site'
import { jsonLd, type StructuredData } from '../lib/structured-data'
import Nav from './nav'
import styles from './page.module.css'

interface Props {
  /** Canonical path of the page, e.g. /works/1. Left out on error pages. */
  path?: string
  title?: string
  description?: string
  image?: SizedImage
  /**
   * Set when the page renders its own <h1>. Otherwise the title is added as
   * one that is only visible to assistive technology.
   */
  hasOwnHeading?: boolean
  /** Describes the page to search engines, see lib/structured-data.ts */
  structuredData?: StructuredData
  /** Navigation between sibling pages. Shown below the main navigation. */
  subNav?: ReactNode
  children: ReactNode
}

const Page = ({
  path,
  title,
  description = 'Hlynur Hallsson, visual artist in Akureyri and Berlin. Works, projects, exhibitions and publications.',
  image,
  hasOwnHeading = false,
  structuredData,
  subNav,
  children,
}: Props) => {
  const fullTitle = title ? `${title} // ${siteName}` : siteName
  const url = path && siteUrl + path

  return (
    <div className={styles.page}>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        {url ? (
          <link rel="canonical" href={url} />
        ) : (
          <meta name="robots" content="noindex" />
        )}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        {url && <meta property="og:url" content={url} />}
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
        {structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
          />
        )}
      </Head>

      <a href="#content" className={styles.skipLink}>
        Skip to content
      </a>

      <header>
        <Nav path={path} />
        {subNav}
      </header>

      {/* Focusable so that the skip link also moves the keyboard focus */}
      <main id="content" className={styles.main} tabIndex={-1}>
        {!hasOwnHeading && (
          <h1 className="visually-hidden">{title ?? 'Hlynur Hallsson'}</h1>
        )}

        {children}
      </main>
    </div>
  )
}

export default Page
