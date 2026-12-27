import { GetStaticProps } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import Page from '../../components/page'
import SubNav from '../../components/sub-nav'
import { works } from '../../content/works'
import type { SizedImage } from '../../lib/image'
import { worksNav, type NavItem } from '../../lib/navigation'
import styles from './index.module.css'

const THUMBNAIL_HEIGHT = 200

interface Props {
  nav: NavItem[]
  thumbnails: { id: number; title: string; image: SizedImage }[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: {
    nav: worksNav(),
    thumbnails: works.flatMap(({ id, title, thumbnail }) =>
      thumbnail ? [{ id, title, image: thumbnail }] : []
    ),
  },
})

const Works = ({ nav, thumbnails }: Props) => (
  <Page
    path="/works"
    title="WORKS"
    image={thumbnails[0].image}
    subNav={<SubNav label="Works" items={nav} path="/works" />}
  >
    <div className={styles.thumbnails}>
      {thumbnails.map(({ id, title, image }) => (
        <Link key={id} href={`/works/${id}`}>
          <Image
            src={image.src}
            alt={title}
            width={Math.round((image.width / image.height) * THUMBNAIL_HEIGHT)}
            height={THUMBNAIL_HEIGHT}
          />
        </Link>
      ))}
    </div>
  </Page>
)

export default Works
