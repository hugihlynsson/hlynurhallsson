import { GetStaticProps } from 'next'

import Heading from '../components/heading'
import Page from '../components/page'
import { cv } from '../content/cv'
import type { CVSection } from '../content/types'
import { image, type SizedImage } from '../lib/image'
import styles from './cv.module.css'

const CVList = ({ entries, note }: Omit<CVSection, 'title'>) => (
  <div className={styles.list}>
    {note && <p className={styles.note}>{note}</p>}
    {entries.map(({ year, items }, i) => (
      <div key={i} className={styles.row}>
        <div className={styles.year}>{year}</div>
        <div className={styles.items}>
          {items.map((item, j) => (
            <p key={j} className={styles.item}>
              {item}
            </p>
          ))}
        </div>
      </div>
    ))}
  </div>
)

interface Props {
  sections: CVSection[]
  portrait: SizedImage
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { sections: cv, portrait: image('/images/cv/2.jpg') },
})

const CV = ({ sections, portrait }: Props) => (
  <Page
    path="/cv"
    title="CV"
    description="Biography, exhibitions, performances, publications and bibliography of the visual artist Hlynur Hallsson."
    image={portrait}
  >
    {sections.map(({ title, ...section }) => (
      <section key={title} className={styles.section}>
        <Heading as="h2">{title}</Heading>
        <CVList {...section} />
      </section>
    ))}

    <section className={styles.section}>
      <Heading as="h2">Slóðir - Links - Links</Heading>
      <p>
        <a href="https://hlynur.is/" target="_blank" rel="noreferrer">
          hlynur.is
        </a>
        <br />
        <a href="http://www.hallsson.de/" target="_blank" rel="noreferrer">
          hallsson.de
        </a>
        <br />
        <a
          href="https://www.kuckei-kuckei.de/"
          target="_blank"
          rel="noreferrer"
        >
          kuckei-kuckei.de
        </a>
      </p>
    </section>
  </Page>
)

export default CV
