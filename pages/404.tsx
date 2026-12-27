import Link from 'next/link'

import Page from '../components/page'
import styles from './404.module.css'

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

const NotFound = () => (
  <Page title="PAGE NOT FOUND" hasOwnHeading>
    <h1 className={styles.heading}>Page not found</h1>
    <p className={styles.text}>
      This page does not exist or has moved. Try the{' '}
      <Link href="/works">works</Link>, the{' '}
      <Link href="/projects">projects</Link> or the{' '}
      <Link href="/">front page</Link>.
    </p>
  </Page>
)

export default NotFound
