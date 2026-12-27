import type { Block, ImageBlock } from '../content/types'

/** Strips the markup that <RichText> supports. */
export const plainText = (text: string) =>
  text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()

/** Builds a meta description from the first text blocks. */
export const describe = (blocks: Block[], maxLength = 160) => {
  const text = plainText(
    blocks.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join(' ')
  )
  if (text.length <= maxLength) return text || undefined
  return `${text.slice(0, maxLength).replace(/\s+\S*$/, '')}…`
}

export const firstImage = (blocks: Block[]) =>
  blocks.find((b): b is ImageBlock => b.type === 'image')?.image
