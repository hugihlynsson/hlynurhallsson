import { GetStaticProps } from 'next'

import Page from '../components/page'
import Picture from '../components/picture'
import { catalogues } from '../content/catalogues'
import type { SizedImage } from '../lib/image'
import styles from './catalogues.module.css'

interface Props {
  images: SizedImage[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { images: catalogues },
})

const Catalogues = ({ images }: Props) => (
  <Page path="/catalogues" title="CATALOGUES" image={images[0]}>
    {images.map((image, i) => (
      <div key={image.src} className={styles.catalogue}>
        <Picture
          image={image}
          alt={`Hlynur Hallsson catalogue ${images.length - i}`}
          eager={i === 0}
        />
      </div>
    ))}
  </Page>
)

export default Catalogues
