import type { SizedImage } from '../lib/image'

/**
 * Text fields support a small markup subset, rendered by <RichText>:
 * **bold**, [label](url) and \n for line breaks.
 */
export type ImageBlock = { type: 'image'; image: SizedImage; caption?: string }

export type Block =
  | ImageBlock
  | { type: 'title'; text: string }
  | { type: 'subtitle'; text: string }
  | { type: 'text'; text: string }
  | { type: 'list'; title: string; items: string[]; footnote?: string }
  | { type: 'note'; blocks: Block[] }
  | { type: 'columns'; columns: { lang?: string; blocks: Block[] }[] }

export interface Work {
  id: number
  title: string
  /** Shorter name for the navigation. Defaults to the title. */
  label?: string
  /** Works without a thumbnail are only listed in the navigation. */
  thumbnail?: SizedImage
  blocks: Block[]
}

export interface ProjectSection {
  slug: string
  label: string
  blocks: Block[]
}

export interface Project {
  slug: string
  title: string
  /** Shorter name for the navigation. Defaults to the title. */
  label?: string
  /** Heading shown on the project page. */
  heading?: string
  thumbnail: SizedImage
  hero?: SizedImage
  blocks: Block[]
  /**
   * Each section gets its own page, and the first one is also shown on the
   * project page. A section with the same slug as the project only lives there.
   */
  sections?: ProjectSection[]
}

export interface CVSection {
  title: string
  note?: string
  entries: { year: string; items: string[] }[]
}

export interface Issue {
  version: string
  time?: string
  cover?: SizedImage
  contributors: (string | { name: string; note: string })[]
}
