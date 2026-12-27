import { GetStaticProps } from 'next'

import Page from '../components/page'
import Picture from '../components/picture'
import { catalogues } from '../content/catalogues'
import type { SizedImage } from '../lib/image'

interface Props {
  images: SizedImage[]
}

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { images: catalogues },
})

const Catalouges = ({ images }: Props) => (
  <Page path="/catalouges" title="CATALOUGES" image={images[0]}>
    {images.map((image, i) => (
      <div key={image.src}>
        <Picture
          image={image}
          alt={`Hlynur Hallsson catalogue ${images.length - i}`}
          eager={i === 0}
        />
      </div>
    ))}

    <style jsx>{`
      div {
        margin-bottom: 32px;
      }
    `}</style>
  </Page>
)

export default Catalouges
