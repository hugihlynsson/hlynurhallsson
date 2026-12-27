import { GetStaticProps } from 'next'

import Page from '../components/page'
import Picture from '../components/picture'
import RichText from '../components/rich-text'
import { home } from '../content/home'
import type { ImageBlock } from '../content/types'
import { image, type SizedImage } from '../lib/image'
import { plainText } from '../lib/rich-text'
import { artist } from '../lib/structured-data'
import styles from './index.module.css'

interface Props {
  portrait: SizedImage
  images: ImageBlock[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { images: home, portrait: image('/images/cv/2.jpg') },
})

const Index = ({ images, portrait }: Props) => (
  <Page path="/" image={images[0].image} structuredData={artist(portrait)}>
    {images.map(({ image: picture, caption = '' }, i) => (
      <div key={picture.src}>
        <Picture image={picture} alt={plainText(caption)} eager={i === 0} />
        <p className={styles.caption}>
          <RichText text={caption} />
        </p>
      </div>
    ))}
  </Page>
)

export default Index
