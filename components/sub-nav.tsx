import Link from 'next/link'

import type { NavItem } from '../lib/navigation'
import styles from './sub-nav.module.css'

interface Props {
  /** Tells the navigations of a page apart for assistive technology. */
  label: string
  items: NavItem[]
  /** Path of the current page. */
  path: string
  /** The item to highlight, when it is not the current page itself. */
  current?: string
}

const SubNav = ({ label, items, path, current = path }: Props) => (
  <nav className={styles.nav} aria-label={label}>
    {items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={item.href === current ? styles.current : undefined}
        aria-current={item.href === path ? 'page' : undefined}
      >
        {item.label}
      </Link>
    ))}
  </nav>
)

export default SubNav
