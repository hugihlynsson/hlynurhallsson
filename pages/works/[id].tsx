import { GetStaticPaths, GetStaticProps } from 'next'

import Blocks from '../../components/blocks'
import Page from '../../components/page'
import Pager from '../../components/pager'
import type { Work } from '../../content/types'
import { works } from '../../content/works'
import { workNeighbours, type Neighbours } from '../../lib/navigation'
import { creativeWork } from '../../lib/structured-data'
import { describe, firstImage } from '../../lib/text'
import styles from './[id].module.css'

interface Props {
  work: Work
  neighbours: Neighbours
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
  return { props: { work, neighbours: workNeighbours(work.id) } }
}

const WorkPage = ({ work, neighbours }: Props) => {
  const path = `/works/${work.id}`
  const description = work.description ?? describe(work.blocks, work.lang)
  const image = firstImage(work.blocks) ?? work.thumbnail

  return (
    <Page
      path={path}
      title={work.title}
      description={description}
      image={image}
      structuredData={creativeWork({
        path,
        name: work.title,
        description,
        image,
      })}
      hasOwnHeading
      subNav={<Pager label="Works" {...neighbours} />}
    >
      <h1 className={styles.title}>
        {work.title}
        {work.year && <span className={styles.year}> {work.year}</span>}
      </h1>

      <Blocks
        blocks={work.blocks}
        lang={work.lang}
        imageAlt={`${work.title} by Hlynur Hallsson`}
        eagerFirstImage
      />

      <Pager label="More works" {...neighbours} />
    </Page>
  )
}

export default WorkPage
