import { GetStaticProps } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import Page from '../../components/page'
import type { Work } from '../../content/types'
import { works } from '../../content/works'
import { firstTitle } from '../../lib/text'
import styles from './index.module.css'

const THUMBNAIL_HEIGHT = 200

interface Props {
  works: (Pick<Work, 'id' | 'title' | 'year' | 'thumbnail'> & {
    /** Shown for works without a thumbnail. */
    text?: string
  })[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: {
    // Next.js does not accept undefined in props, so keys are left out instead
    works: works.map(({ id, title, year, thumbnail, blocks }) => ({
      id,
      title,
      ...(year && { year }),
      ...(thumbnail ? { thumbnail } : { text: firstTitle(blocks) ?? title }),
    })),
  },
})

const Works = ({ works }: Props) => (
  <Page
    path="/works"
    title="WORKS"
    image={works.find(({ thumbnail }) => thumbnail)?.thumbnail}
  >
    <ul className={styles.works}>
      {works.map(({ id, title, year, thumbnail, text }, i) => (
        <li key={id}>
          <Link href={`/works/${id}`}>
            {thumbnail ? (
              <Image
                src={thumbnail.src}
                alt=""
                width={Math.round(
                  (thumbnail.width / thumbnail.height) * THUMBNAIL_HEIGHT
                )}
                height={THUMBNAIL_HEIGHT}
                loading={i < 4 ? 'eager' : 'lazy'}
              />
            ) : (
              <span className={styles.text} aria-hidden="true">
                {text}
              </span>
            )}
            <span className={styles.caption}>
              <span className={styles.title}>{title}</span> {year}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </Page>
)

export default Works
