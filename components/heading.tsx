import { ReactNode } from 'react'

import type { Lang } from '../content/types'
import styles from './heading.module.css'

interface Props {
  as: 'h1' | 'h2' | 'h3'
  small?: boolean
  uppercase?: boolean
  lang?: Lang
  /** For margins, which depend on where the heading is used. */
  className?: string
  children: ReactNode
}

/** A heading with a thick line below it. */
const Heading = ({
  as: Tag,
  small = false,
  uppercase = false,
  lang,
  className,
  children,
}: Props) => (
  <Tag
    lang={lang}
    className={[
      styles.heading,
      small && styles.small,
      uppercase && styles.uppercase,
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    {children}
  </Tag>
)

export default Heading
