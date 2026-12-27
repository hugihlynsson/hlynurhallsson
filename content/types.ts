import type { SizedImage } from '../lib/image'

/** Languages used in the content. The interface itself is in English. */
export type Lang = 'en' | 'is' | 'de' | 'sv'

/**
 * Text fields support a small markup subset, rendered by <RichText>:
 * **bold**, [label](url) and \n for line breaks.
 */
export type ImageBlock = { type: 'image'; image: SizedImage; caption?: string }

export type Block =
  | ImageBlock
  | { type: 'title' | 'subtitle' | 'text'; text: string; lang?: Lang }
  | { type: 'list'; title: string; items: string[]; footnote?: string }
  | { type: 'note'; blocks: Block[] }
  | { type: 'columns'; columns: { lang?: Lang; blocks: Block[] }[] }

export interface Work {
  id: number
  title: string
  /** The year it was first shown. Left out when it is not known. */
  year?: number
  /** Shorter name for the navigation. Defaults to the title. */
  label?: string
  /** Works without a thumbnail are listed with their first title block. */
  thumbnail?: SizedImage
  /** For search results and link previews. Defaults to the first texts. */
  description?: string
  /** Language of the blocks, unless they set their own. Defaults to English. */
  lang?: Lang
  blocks: Block[]
}

export interface ProjectSection {
  slug: string
  label: string
  /** For search results and link previews. Defaults to the first texts. */
  description?: string
  /** Language of the blocks, unless they set their own. Defaults to English. */
  lang?: Lang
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
  /** For search results and link previews. Defaults to the first texts. */
  description?: string
  /**
   * Language of the blocks, unless they set their own. Defaults to English.
   * Does not apply to the sections.
   */
  lang?: Lang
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
