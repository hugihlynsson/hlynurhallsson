import Link from 'next/link'

const items = [
  { href: '/cv', label: 'CV' },
  { href: '/blattblad', label: 'Blatt Blað' },
  { href: '/projects', label: 'Projects' },
  { href: '/works', label: 'Works' },
  { href: '/catalouges', label: 'Catalouges' },
  { href: '/contact', label: 'Contact' },
]

interface Props {
  path: string
}

const Nav = ({ path }: Props) => (
  <nav className="main-nav">
    <ul>
      <li>
        <Link
          href="/"
          className={path === '/' ? 'current' : ''}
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
              path === href || path.startsWith(`${href}/`) ? 'current' : ''
            }
            aria-current={path === href ? 'page' : undefined}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>

    <style jsx global>{`
      .main-nav ul {
        list-style: none;
        display: flex;
        flex-wrap: wrap;
        padding: 0;
        margin: 0;
        margin-right: -16px;
      }
      .main-nav li {
        font-size: 16px;
        margin-right: 16px;
        margin-bottom: 16px;
      }
      .main-nav a {
        display: block;
        color: black;
        text-decoration: none;
        text-transform: uppercase;
        padding: 6px 10px 6px;
        transition: all 0.2s;
        font-weight: 600;
      }
      .main-nav .current {
        background-color: black;
        color: white;
      }
      nav a:hover {
        background-color: black;
        color: white;
      }

      @media (min-width: 900px) {
        .main-nav a:first-child:not(.current) {
          margin-left: -10px;
        }
      }
    `}</style>
  </nav>
)

export default Nav
