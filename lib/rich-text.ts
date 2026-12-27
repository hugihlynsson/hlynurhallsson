export type Token =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'link'; text: string; href: string }
  | { type: 'break' }

// The URL may contain balanced parentheses, e.g. /wiki/Pile_(disambiguation)
const MARKUP = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)|\n/g

/**
 * Parses the markup supported in text fields: **bold**, [label](url) and \n
 * for line breaks. Anything else is kept as plain text.
 */
export const parseRichText = (source: string): Token[] => {
  const tokens: Token[] = []
  let end = 0

  for (const match of source.matchAll(MARKUP)) {
    const [markup, bold, label, href] = match
    if (match.index > end)
      tokens.push({ type: 'text', text: source.slice(end, match.index) })

    if (bold !== undefined) tokens.push({ type: 'bold', text: bold })
    else if (href !== undefined)
      tokens.push({ type: 'link', text: label, href })
    else tokens.push({ type: 'break' })

    end = match.index + markup.length
  }

  if (end < source.length)
    tokens.push({ type: 'text', text: source.slice(end) })

  return tokens
}

/** The text without any markup, on a single line. */
export const plainText = (source: string) =>
  parseRichText(source)
    .map((token) => (token.type === 'break' ? ' ' : token.text))
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
