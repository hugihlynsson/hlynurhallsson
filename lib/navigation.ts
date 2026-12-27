import { projects } from '../content/projects'
import type { Project, ProjectSection, Work } from '../content/types'
import { works } from '../content/works'

export interface NavItem {
  href: string
  label: string
}

export interface Neighbours {
  previous: NavItem | null
  next: NavItem | null
}

/** The works before and after a work, in the order they are listed. */
export const workNeighbours = (id: number): Neighbours => {
  const index = works.findIndex((work) => work.id === id)
  const item = (work?: Work) =>
    work ? { href: `/works/${work.id}`, label: work.label ?? work.title } : null

  return { previous: item(works[index - 1]), next: item(works[index + 1]) }
}

export const projectsNav = (): NavItem[] =>
  projects.map(({ slug, title, label = title }) => ({
    href: `/projects/${slug}`,
    label,
  }))

export const sectionHref = (project: Project, section: ProjectSection) =>
  section.slug === project.slug
    ? `/projects/${project.slug}`
    : `/projects/${project.slug}/${section.slug}`

export const sectionsNav = (project: Project): NavItem[] =>
  (project.sections ?? []).map((section) => ({
    href: sectionHref(project, section),
    label: section.label,
  }))
