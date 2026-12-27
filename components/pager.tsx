import Link from 'next/link'

import type { Neighbours } from '../lib/navigation'
import styles from './pager.module.css'

interface Props extends Neighbours {
  /** Tells the navigations of a page apart for assistive technology. */
  label: string
}

/** Links to the pages before and after the current one. */
const Pager = ({ label, previous, next }: Props) => (
  <nav className={styles.nav} aria-label={label}>
    {previous && (
      <Link href={previous.href} rel="prev">
        <span aria-hidden="true">← </span>
        <span className="visually-hidden">Previous: </span>
        {previous.label}
      </Link>
    )}
    {next && (
      <Link href={next.href} rel="next" className={styles.next}>
        <span className="visually-hidden">Next: </span>
        {next.label}
        <span aria-hidden="true"> →</span>
      </Link>
    )}
  </nav>
)

export default Pager
