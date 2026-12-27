import { GetStaticProps } from 'next'

import Page from '../components/page'
import Picture from '../components/picture'
import RichText from '../components/rich-text'
import { home } from '../content/home'
import type { ImageBlock } from '../content/types'
import { plainText } from '../lib/rich-text'
import styles from './index.module.css'

interface Props {
  images: ImageBlock[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { images: home },
})

const Index = ({ images }: Props) => (
  <Page path="/" image={images[0].image}>
    {images.map(({ image, caption = '' }, i) => (
      <div key={image.src}>
        <Picture image={image} alt={plainText(caption)} eager={i === 0} />
        <p className={styles.caption}>
          <RichText text={caption} />
        </p>
      </div>
    ))}
  </Page>
)

export default Index
