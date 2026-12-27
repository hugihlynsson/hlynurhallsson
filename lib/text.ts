import type { Block, ImageBlock, Lang } from '../content/types'
import { plainText } from './rich-text'

interface LocalizedText {
  text: string
  lang: Lang
}

const texts = (blocks: Block[], lang: Lang): LocalizedText[] =>
  blocks.flatMap((block) => {
    if (block.type === 'text')
      return [{ text: block.text, lang: block.lang ?? lang }]
    if (block.type === 'columns')
      return block.columns.flatMap((column) =>
        texts(column.blocks, column.lang ?? lang)
      )
    return []
  })

/**
 * Builds a meta description from the first text blocks. Uses a single
 * language: English if there is any, otherwise the one that comes first.
 */
export const describe = (
  blocks: Block[],
  lang: Lang = 'en',
  maxLength = 160
) => {
  const all = texts(blocks, lang)
  const chosen = all.some((t) => t.lang === 'en') ? 'en' : all[0]?.lang
  const text = plainText(
    all
      .filter((t) => t.lang === chosen)
      .map((t) => t.text)
      .join(' ')
  )
  if (text.length <= maxLength) return text || undefined
  return `${text.slice(0, maxLength).replace(/\s+\S*$/, '')}…`
}

export const firstImage = (blocks: Block[]) =>
  blocks.find((b): b is ImageBlock => b.type === 'image')?.image

export const firstTitle = (blocks: Block[]) => {
  for (const block of blocks)
    if (block.type === 'title') return plainText(block.text)
}
