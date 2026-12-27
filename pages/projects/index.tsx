import { GetStaticProps } from 'next'
import Link from 'next/link'

import Page from '../../components/page'
import Picture from '../../components/picture'
import SubNav from '../../components/sub-nav'
import { projects } from '../../content/projects'
import type { Project } from '../../content/types'
import { projectsNav, type NavItem } from '../../lib/navigation'
import styles from './index.module.css'

interface Props {
  nav: NavItem[]
  projects: Pick<Project, 'slug' | 'title' | 'thumbnail'>[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: {
    nav: projectsNav(),
    projects: projects.map(({ slug, title, thumbnail }) => ({
      slug,
      title,
      thumbnail,
    })),
  },
})

const Projects = ({ nav, projects }: Props) => (
  <Page
    path="/projects"
    title="PROJECTS"
    image={projects[0].thumbnail}
    subNav={<SubNav label="Projects" items={nav} path="/projects" />}
  >
    <div className={styles.projects}>
      {projects.map(({ slug, title, thumbnail }, i) => (
        <Link key={slug} href={`/projects/${slug}`} className={styles.project}>
          <Picture image={thumbnail} alt="" eager={i === 0} />
          <span>{title}</span>
        </Link>
      ))}
    </div>
  </Page>
)

export default Projects
