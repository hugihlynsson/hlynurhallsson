import { GetStaticProps } from 'next'

import Page from '../components/page'
import Picture from '../components/picture'
import RichText from '../components/rich-text'
import { home } from '../content/home'
import type { ImageBlock } from '../content/types'
import { plainText } from '../lib/rich-text'

interface Props {
  images: ImageBlock[]
}

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { images: home },
})

const Index = ({ images }: Props) => (
  <Page path="/" image={images[0].image}>
    {images.map(({ image, caption = '' }, i) => (
      <div key={image.src}>
        <Picture image={image} alt={plainText(caption)} eager={i === 0} />
        <p>
          <RichText text={caption} />
        </p>
      </div>
    ))}

    <style jsx>{`
      p {
        margin-top: 8px;
        margin-bottom: 32px;
      }
    `}</style>
  </Page>
)

export default Index
