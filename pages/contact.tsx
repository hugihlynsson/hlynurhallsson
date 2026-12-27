import { GetStaticProps } from 'next'

import Page from '../components/page'
import Picture from '../components/picture'
import { image, type SizedImage } from '../lib/image'
import styles from './contact.module.css'

interface Props {
  portrait: SizedImage
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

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

    <h2 className={styles.name}>Hlynur Hallsson</h2>

    <p className={styles.details}>
      Prenzlauer Allee 49, 10405 Berlin, Germany
      <br />
      Aðalstræti 16, IS-600 Akureyri
      <br />
      E-Mail:{' '}
      <a href="mailto:hlynurhallsson@gmail.com">hlynurhallsson@gmail.com</a>
      <br />
      TEL: <a href="tel:+3546594744">+354 659 4744</a>
    </p>
  </Page>
)

export default Contact
