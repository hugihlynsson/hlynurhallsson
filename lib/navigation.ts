import { projects } from '../content/projects'
import type { Project, ProjectSection } from '../content/types'
import { works } from '../content/works'

export interface NavItem {
  href: string
  label: string
}

export const worksNav = (): NavItem[] =>
  works.map(({ id, title, label = title }) => ({ href: `/works/${id}`, label }))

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
