import Link from 'next/link'

import type { NavItem } from '../lib/navigation'

interface Props {
  items: NavItem[]
  /** Path of the current page, if it is one of the items. */
  current?: string
}

const SubNav = ({ items, current }: Props) => (
  <nav className="sub-nav">
    {items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={item.href === current ? 'sub-nav-current' : ''}
        aria-current={item.href === current ? 'page' : undefined}
      >
        {item.label}
      </Link>
    ))}

    <style jsx global>{`
      .sub-nav {
        margin-bottom: 24px;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .sub-nav a {
        display: inline-block;
        text-decoration: none;
        color: black;
        font-size: 14px;
        font-weight: 600;
        text-transform: uppercase;
        padding: 2px 8px;
        transition: all 0.2s;
      }
      .sub-nav a:hover,
      .sub-nav .sub-nav-current {
        background-color: black;
        color: white;
      }
    `}</style>
  </nav>
)

export default SubNav
