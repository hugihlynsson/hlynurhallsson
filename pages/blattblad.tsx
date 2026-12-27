import { GetStaticProps } from 'next'

import BlattBlad from '../components/blattblad'
import Blocks from '../components/blocks'
import Page from '../components/page'
import { about, issues } from '../content/blattblad'
import type { Block, Issue } from '../content/types'

interface Props {
  about: Block[]
  issues: Issue[]
}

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

    <div className="issues">
      {issues.map((issue, i) => (
        <BlattBlad key={i} {...issue} />
      ))}
    </div>

    <style jsx>{`
      .issues {
        display: grid;
        gap: 32px;
      }
    `}</style>
  </Page>
)

export default BlattBladPage
