import { ReactNode } from 'react'

import Heading from './heading'
import styles from './project-heading.module.css'

/** The <h1> of project pages. Set `hasOwnHeading` on <Page> when using it. */
const ProjectHeading = ({ children }: { children: ReactNode }) => (
  <Heading as="h1" uppercase className={styles.heading}>
    {children}
  </Heading>
)

export default ProjectHeading
