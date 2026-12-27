import Link from 'next/link'
import styles from './nav.module.css'

const items = [
  { href: '/cv', label: 'CV' },
  { href: '/blattblad', label: 'Blatt Blað' },
  { href: '/projects', label: 'Projects' },
  { href: '/works', label: 'Works' },
  { href: '/catalogues', label: 'Catalogues' },
  { href: '/contact', label: 'Contact' },
]

interface Props {
  path?: string
}

const Nav = ({ path }: Props) => (
  <nav className={styles.nav} aria-label="Main">
    <ul>
      <li>
        <Link
          href="/"
          className={path === '/' ? styles.current : undefined}
          aria-current={path === '/' ? 'page' : undefined}
        >
          Hlynur Hallsson
        </Link>
      </li>

      {items.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            className={
              path === href || path?.startsWith(`${href}/`)
                ? styles.current
                : undefined
            }
            aria-current={path === href ? 'page' : undefined}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)

export default Nav
