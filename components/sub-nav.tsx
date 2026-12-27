import Link from 'next/link'

import type { NavItem } from '../lib/navigation'
import styles from './sub-nav.module.css'

interface Props {
  items: NavItem[]
  /** Path of the current page, if it is one of the items. */
  current?: string
}

const SubNav = ({ items, current }: Props) => (
  <nav className={styles.nav}>
    {items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={item.href === current ? styles.current : undefined}
        aria-current={item.href === current ? 'page' : undefined}
      >
        {item.label}
      </Link>
    ))}
  </nav>
)

export default SubNav
