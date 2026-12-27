import { parseRichText } from '../lib/rich-text'

/** Renders **bold**, [label](url) and line breaks. */
const RichText = ({ text }: { text: string }) =>
  parseRichText(text).map((token, i) => {
    switch (token.type) {
      case 'text':
        return token.text
      case 'bold':
        return <strong key={i}>{token.text}</strong>
      case 'link':
        return (
          <a key={i} href={token.href}>
            {token.text}
          </a>
        )
      case 'break':
        return <br key={i} />
    }
  })

export default RichText
