import type { Block, ImageBlock } from '../content/types'
import { plainText } from './rich-text'

/** Columns hold translations of the same text, so only the first is used. */
const texts = (blocks: Block[]): string[] =>
  blocks.flatMap((block) => {
    if (block.type === 'text') return [block.text]
    if (block.type === 'columns') return texts(block.columns[0]?.blocks ?? [])
    return []
  })

/** Builds a meta description from the first text blocks. */
export const describe = (blocks: Block[], maxLength = 160) => {
  const text = plainText(texts(blocks).join(' '))
  if (text.length <= maxLength) return text || undefined
  return `${text.slice(0, maxLength).replace(/\s+\S*$/, '')}…`
}

export const firstImage = (blocks: Block[]) =>
  blocks.find((b): b is ImageBlock => b.type === 'image')?.image
