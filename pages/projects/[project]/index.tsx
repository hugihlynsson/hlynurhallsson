import { GetStaticPaths, GetStaticProps } from 'next'

import Blocks from '../../../components/blocks'
import Page from '../../../components/page'
import Picture from '../../../components/picture'
import ProjectHeading from '../../../components/project-heading'
import SubNav from '../../../components/sub-nav'
import { projects } from '../../../content/projects'
import type { Project } from '../../../content/types'
import { projectsNav, sectionsNav, type NavItem } from '../../../lib/navigation'
import { describe } from '../../../lib/text'

interface Props {
  /** Only includes the first section, the others have their own pages. */
  project: Project
  nav: NavItem[]
  sections: NavItem[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.map(({ slug }) => ({ params: { project: slug } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const project = projects.find(({ slug }) => slug === params?.project)
  if (!project) return { notFound: true }

  return {
    props: {
      project: { ...project, sections: project.sections?.slice(0, 1) ?? [] },
      nav: projectsNav(),
      sections: sectionsNav(project),
    },
  }
}

const ProjectPage = ({ project, nav, sections }: Props) => {
  const { title, heading, hero, blocks } = project
  const path = `/projects/${project.slug}`
  const section = project.sections?.[0]

  return (
    <Page
      path={path}
      title={heading ?? title}
      description={project.description ?? describe(blocks, project.lang)}
      image={project.thumbnail}
      hasOwnHeading={Boolean(heading)}
      subNav={<SubNav label="Projects" items={nav} path={path} />}
    >
      {hero && <Picture image={hero} alt={title} eager />}
      {heading && <ProjectHeading>{heading}</ProjectHeading>}

      <Blocks
        blocks={blocks}
        lang={project.lang}
        imageAlt={title}
        eagerFirstImage={!hero}
      />

      {section && (
        <>
          <SubNav
            label="Sections"
            items={sections}
            path={path}
            current={sections[0].href}
          />
          <Blocks
            blocks={section.blocks}
            lang={section.lang}
            imageAlt={`${section.label}, ${title}`}
          />
        </>
      )}
    </Page>
  )
}

export default ProjectPage
