import { GetStaticProps } from 'next'

import BlattBlad from '../components/blattblad'
import Blocks from '../components/blocks'
import Page from '../components/page'
import { about, issues } from '../content/blattblad'
import type { Block, Issue } from '../content/types'
import styles from './blattblad.module.css'

interface Props {
  about: Block[]
  issues: Issue[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { about, issues },
})

const BlattBladPage = ({ about, issues }: Props) => (
  <Page
    path="/blattblad"
    title="BLATT BLAÐ"
    description="Blatt Blað is an artists' magazine founded in 1994, open to everyone and published in 100 numbered copies per issue."
    image={issues[0].cover}
  >
    <Blocks blocks={about} imageAlt="Blatt Blað" />

    <div className={styles.issues}>
      {issues.map((issue, i) => (
        <BlattBlad key={i} {...issue} />
      ))}
    </div>
  </Page>
)

export default BlattBladPage
