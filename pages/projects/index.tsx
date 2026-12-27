import { GetStaticProps } from 'next'
import Link from 'next/link'

import Page from '../../components/page'
import Picture from '../../components/picture'
import SubNav from '../../components/sub-nav'
import { projects } from '../../content/projects'
import type { Project } from '../../content/types'
import { projectsNav, type NavItem } from '../../lib/navigation'

interface Props {
  nav: NavItem[]
  projects: Pick<Project, 'slug' | 'title' | 'thumbnail'>[]
}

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
  <Page path="/projects" title="PROJECTS" image={projects[0].thumbnail}>
    <SubNav items={nav} />

    <div className="grid">
      {projects.map(({ slug, title, thumbnail }, i) => (
        <Link key={slug} href={`/projects/${slug}`} className="project-link">
          <Picture image={thumbnail} alt="" eager={i === 0} />
          <span>{title}</span>
        </Link>
      ))}
    </div>

    <style jsx>{`
      .grid {
        display: flex;
        flex-direction: column;
        gap: 24px;
        margin-top: 16px;
      }
    `}</style>
    <style jsx global>{`
      .project-link {
        display: block;
        text-decoration: none;
        color: black;
        text-transform: uppercase;
      }
      .project-link span {
        display: block;
        font-size: 14px;
        margin-top: 8px;
      }
    `}</style>
  </Page>
)

export default Projects
