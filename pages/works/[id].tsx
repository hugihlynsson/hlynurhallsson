import { GetStaticPaths, GetStaticProps } from 'next'

import Blocks from '../../components/blocks'
import Page from '../../components/page'
import SubNav from '../../components/sub-nav'
import type { Work } from '../../content/types'
import { works } from '../../content/works'
import { worksNav, type NavItem } from '../../lib/navigation'
import { describe, firstImage } from '../../lib/text'

interface Props {
  work: Work
  nav: NavItem[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticPaths: GetStaticPaths = () => ({
  paths: works.map(({ id }) => ({ params: { id: String(id) } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const work = works.find(({ id }) => String(id) === params?.id)
  if (!work) return { notFound: true }
  return { props: { work, nav: worksNav() } }
}

const WorkPage = ({ work, nav }: Props) => {
  const path = `/works/${work.id}`

  return (
    <Page
      path={path}
      title={work.title}
      description={work.description ?? describe(work.blocks, work.lang)}
      image={firstImage(work.blocks) ?? work.thumbnail}
    >
      <SubNav label="Works" items={nav} path={path} />

      <Blocks
        blocks={work.blocks}
        lang={work.lang}
        imageAlt={`${work.title} by Hlynur Hallsson`}
        eagerFirstImage
      />
    </Page>
  )
}

export default WorkPage
