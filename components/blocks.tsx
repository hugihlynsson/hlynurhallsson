import type { Block, Lang } from '../content/types'
import { plainText } from '../lib/rich-text'
import Picture from './picture'
import RichText from './rich-text'

interface Props {
  blocks: Block[]
  /** Language of the blocks that do not set their own. */
  lang?: Lang
  /** Describes images that have no caption. */
  imageAlt: string
  /** Set when the first image is at the top of the page. */
  eagerFirstImage?: boolean
}

const Blocks = ({ blocks, lang, imageAlt, eagerFirstImage = false }: Props) => {
  const firstImage = blocks.findIndex((block) => block.type === 'image')

  return (
    <div className="blocks" lang={lang}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'image':
            return (
              <figure key={i}>
                <Picture
                  image={block.image}
                  alt={block.caption ? plainText(block.caption) : imageAlt}
                  eager={eagerFirstImage && i === firstImage}
                />
                {block.caption && (
                  <figcaption>
                    <RichText text={block.caption} />
                  </figcaption>
                )}
              </figure>
            )
          case 'title':
            return (
              <h2 key={i} lang={block.lang}>
                <RichText text={block.text} />
              </h2>
            )
          case 'subtitle':
            return (
              <h3 key={i} lang={block.lang}>
                <RichText text={block.text} />
              </h3>
            )
          case 'text':
            return (
              <p key={i} lang={block.lang}>
                <RichText text={block.text} />
              </p>
            )
          case 'list':
            return (
              <section key={i} className="list">
                <h3>{block.title}</h3>
                {block.items.map((item, j) => (
                  <p key={j}>
                    <RichText text={item} />
                  </p>
                ))}
                {block.footnote && <p className="footnote">{block.footnote}</p>}
              </section>
            )
          case 'note':
            return (
              <aside key={i}>
                <Blocks blocks={block.blocks} imageAlt={imageAlt} />
              </aside>
            )
          case 'columns':
            return (
              <div key={i} className="columns">
                {block.columns.map((column, j) => (
                  <section key={j} lang={column.lang}>
                    <Blocks blocks={column.blocks} imageAlt={imageAlt} />
                  </section>
                ))}
              </div>
            )
        }
      })}

      <style jsx global>{`
        .blocks figure {
          margin: 0 0 24px;
        }
        .blocks figcaption {
          font-size: 14px;
          line-height: 1.5;
          margin-top: 8px;
        }
        .blocks h2 {
          font-size: 16px;
          font-weight: 600;
          text-transform: uppercase;
          border-bottom: 3px solid black;
          padding-bottom: 8px;
          margin: 0 0 16px;
        }
        .blocks h3 {
          font-size: 14px;
          font-weight: 600;
          border-bottom: 3px solid black;
          padding-bottom: 8px;
          margin: 24px 0 16px;
        }
        .blocks p {
          font-size: 14px;
          line-height: 1.6;
          margin: 0 0 12px;
          overflow-wrap: break-word;
        }
        .blocks a {
          color: inherit;
        }
        .blocks .list {
          margin: 24px 0;
        }
        .blocks .list h3 {
          border: 0;
          padding: 0;
          margin: 0 0 8px;
        }
        .blocks .list p {
          margin: 0 0 2px;
        }
        .blocks .list .footnote {
          color: #666;
        }
        .blocks aside {
          margin: 32px 0;
          padding: 16px 0;
          border-top: 3px solid black;
          border-bottom: 3px solid black;
        }
        .blocks aside h2 {
          border: 0;
          padding: 0;
          margin: 0 0 8px;
        }
        .blocks .columns {
          margin-bottom: 24px;
        }
        @media (min-width: 900px) {
          .blocks .columns {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }
        }
      `}</style>
    </div>
  )
}

export default Blocks
