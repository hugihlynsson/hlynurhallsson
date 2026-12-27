import type { SizedImage } from './image'
import { siteUrl } from './site'

/** An object from https://schema.org */
export type StructuredData = { '@type': string; [property: string]: unknown }

const artistId = `${siteUrl}/#artist`

export const artist = (image: SizedImage): StructuredData => ({
  '@type': 'Person',
  '@id': artistId,
  name: 'Hlynur Hallsson',
  jobTitle: 'Visual artist',
  url: siteUrl,
  image: siteUrl + image.src,
  sameAs: ['http://www.hallsson.de/'],
})

/** Most works are exhibitions, so this does not claim a type of artwork. */
export const creativeWork = (work: {
  path: string
  name: string
  description?: string
  image?: SizedImage
}): StructuredData => ({
  '@type': 'CreativeWork',
  url: siteUrl + work.path,
  name: work.name,
  description: work.description,
  image: work.image && siteUrl + work.image.src,
  creator: { '@type': 'Person', '@id': artistId, name: 'Hlynur Hallsson' },
})

/** Serialized for a <script>, which a "</script>" in a text would end. */
export const jsonLd = (data: StructuredData) =>
  JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(
    /</g,
    '\\u003c'
  )
