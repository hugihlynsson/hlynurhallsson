import { GetStaticProps } from 'next'

import Page from '../components/page'
import Picture from '../components/picture'
import { image, type SizedImage } from '../lib/image'

interface Props {
  portrait: SizedImage
}

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { portrait: image('/images/cv/2.jpg') },
})

const Contact = ({ portrait }: Props) => (
  <Page path="/contact" title="CONTACT" image={portrait}>
    <Picture
      image={portrait}
      alt="Portrait at a city crosswalk at night"
      eager
    />

    <h2>Hlynur Hallsson</h2>

    <p>
      Prenzlauer Allee 49, 10405 Berlin, Germany
      <br />
      Aðalstræti 16, IS-600 Akureyri
      <br />
      E-Mail:{' '}
      <a href="mailto:hlynurhallsson@gmail.com">hlynurhallsson@gmail.com</a>
      <br />
      TEL: <a href="tel:+3546594744">+354 659 4744</a>
    </p>

    <style jsx>{`
      h2 {
        font-size: 16px;
        font-weight: 600;
        text-transform: uppercase;
        margin-top: 32px;
      }

      a {
        color: inherit;
      }
    `}</style>
  </Page>
)

export default Contact
