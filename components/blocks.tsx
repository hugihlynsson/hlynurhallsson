import type { Block, Lang } from '../content/types'
import { plainText } from '../lib/rich-text'
import Heading from './heading'
import Picture from './picture'
import RichText from './rich-text'
import styles from './blocks.module.css'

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
    <div className={styles.blocks} lang={lang}>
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
              <Heading key={i} as="h2" uppercase lang={block.lang}>
                <RichText text={block.text} />
              </Heading>
            )
          case 'subtitle':
            return (
              <Heading key={i} as="h3" small lang={block.lang}>
                <RichText text={block.text} />
              </Heading>
            )
          case 'text':
            return (
              <p key={i} lang={block.lang}>
                <RichText text={block.text} />
              </p>
            )
          case 'list':
            return (
              <section key={i} className={styles.list}>
                <h3>{block.title}</h3>
                {block.items.map((item, j) => (
                  <p key={j}>
                    <RichText text={item} />
                  </p>
                ))}
                {block.footnote && (
                  <p className={styles.footnote}>{block.footnote}</p>
                )}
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
              <div key={i} className={styles.columns}>
                {block.columns.map((column, j) => (
                  <section key={j} lang={column.lang}>
                    <Blocks blocks={column.blocks} imageAlt={imageAlt} />
                  </section>
                ))}
              </div>
            )
        }
      })}
    </div>
  )
}

export default Blocks
