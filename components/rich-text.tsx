const TOKENS = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\n)/
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/

/** Renders **bold**, [label](url) and line breaks. */
const RichText = ({ text }: { text: string }) =>
  text.split(TOKENS).map((part, i) => {
    if (part === '\n') return <br key={i} />
    if (/^\*\*[^*]+\*\*$/.test(part))
      return <strong key={i}>{part.slice(2, -2)}</strong>

    const link = part.match(LINK)
    if (link)
      return (
        <a key={i} href={link[2]}>
          {link[1]}
        </a>
      )

    return part
  })

export default RichText
