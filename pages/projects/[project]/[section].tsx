import { GetStaticPaths, GetStaticProps } from 'next'

import Blocks from '../../../components/blocks'
import Page from '../../../components/page'
import ProjectHeading from '../../../components/project-heading'
import SubNav from '../../../components/sub-nav'
import { projects } from '../../../content/projects'
import type { ProjectSection } from '../../../content/types'
import { projectsNav, sectionsNav, type NavItem } from '../../../lib/navigation'
import { describe, firstImage } from '../../../lib/text'

interface Props {
  project: { slug: string; title: string }
  section: ProjectSection
  nav: NavItem[]
  sections: NavItem[]
}

// Nothing is interactive, so no JavaScript is sent. See test/build.test.ts
export const config = { unstable_runtimeJS: false }

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.flatMap((project) =>
    (project.sections ?? [])
      .filter((section) => section.slug !== project.slug)
      .map((section) => ({
        params: { project: project.slug, section: section.slug },
      }))
  ),
  fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const project = projects.find(({ slug }) => slug === params?.project)
  const section = project?.sections?.find(
    ({ slug }) => slug === params?.section
  )
  if (!project || !section) return { notFound: true }

  return {
    props: {
      project: { slug: project.slug, title: project.heading ?? project.title },
      section,
      nav: projectsNav(),
      sections: sectionsNav(project),
    },
  }
}

const SectionPage = ({ project, section, nav, sections }: Props) => {
  const projectPath = `/projects/${project.slug}`
  const path = `${projectPath}/${section.slug}`
  const title = `${section.label} // ${project.title}`

  return (
    <Page
      path={path}
      title={title}
      description={
        section.description ??
        describe(section.blocks, section.lang) ??
        `${section.label} in ${project.title}, a project by Hlynur Hallsson.`
      }
      image={firstImage(section.blocks)}
      hasOwnHeading
      subNav={
        <SubNav
          label="Projects"
          items={nav}
          path={path}
          current={projectPath}
        />
      }
    >
      <ProjectHeading>
        {project.title}
        <span className="visually-hidden">: {section.label}</span>
      </ProjectHeading>
      <SubNav label="Sections" items={sections} path={path} />

      <Blocks
        blocks={section.blocks}
        lang={section.lang}
        imageAlt={`${section.label}, ${project.title}`}
        eagerFirstImage
      />
    </Page>
  )
}

export default SectionPage
