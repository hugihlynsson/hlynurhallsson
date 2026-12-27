import assert from 'node:assert/strict'
import { test } from 'node:test'

// Importing the content also checks that every image exists, see lib/image.ts
import { about, issues } from '../content/blattblad'
import { catalogues } from '../content/catalogues'
import { cv } from '../content/cv'
import { home } from '../content/home'
import { projects } from '../content/projects'
import { works } from '../content/works'
import { workNeighbours } from '../lib/navigation'
import { parseRichText } from '../lib/rich-text'
import { firstTitle } from '../lib/text'

const assertUnique = (values: (string | number)[], name: string) => {
  const duplicates = values.filter((value, i) => values.indexOf(value) !== i)
  assert.deepEqual(duplicates, [], `Duplicate ${name}`)
}

/** Every string in the content, however deeply nested. */
const strings = (value: unknown): string[] => {
  if (typeof value === 'string') return [value]
  if (value && typeof value === 'object')
    return Object.values(value).flatMap(strings)
  return []
}

test('identifiers and slugs are unique', () => {
  assertUnique(
    works.map(({ id }) => id),
    'work id'
  )
  assertUnique(
    projects.map(({ slug }) => slug),
    'project slug'
  )
  for (const { slug, sections = [] } of projects)
    assertUnique(
      sections.map((section) => section.slug),
      `section slug in ${slug}`
    )
})

test('slugs are URL safe', () => {
  const slugs = projects.flatMap(({ slug, sections = [] }) => [
    slug,
    ...sections.map((section) => section.slug),
  ])
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/)
})

test('only the first section can share the slug of its project', () => {
  // Such a section has no page of its own, so it must be on the project page
  for (const { slug, sections = [] } of projects)
    assert.ok(
      sections.findIndex((section) => section.slug === slug) <= 0,
      `Section ${slug} is not reachable`
    )
})

test('works and projects have a unique description of a suitable length', () => {
  const descriptions = [...works, ...projects].map(({ title, description }) => {
    assert.ok(description, `${title} has no description`)
    assert.ok(description.length <= 160, `Too long: ${description}`)
    return description
  })
  assertUnique(descriptions, 'description')
})

test('works are listed newest first', () => {
  const years = works.flatMap(({ year }) => year ?? [])
  assert.deepEqual(
    years,
    years.toSorted((a, b) => b - a)
  )
})

test('works without a thumbnail have a title to show instead', () => {
  for (const { title, thumbnail, blocks } of works)
    assert.ok(thumbnail || firstTitle(blocks), title)
})

test('previous and next lead through all works in order', () => {
  const hrefs = works.map(({ id }) => `/works/${id}`)
  works.forEach(({ id }, i) => {
    const { previous, next } = workNeighbours(id)
    assert.equal(previous?.href, hrefs[i - 1])
    assert.equal(next?.href, hrefs[i + 1])
  })
})

// React uses these as keys
test('images and CV sections that are listed by key are unique', () => {
  assertUnique(
    home.map(({ image }) => image.src),
    'home image'
  )
  assertUnique(
    catalogues.map(({ src }) => src),
    'catalogue image'
  )
  assertUnique(
    cv.map(({ title }) => title),
    'CV section'
  )
})

test('markup is well formed', () => {
  const content = { about, issues, catalogues, cv, home, projects, works }
  for (const text of strings(content))
    for (const token of parseRichText(text)) {
      if (token.type === 'link')
        assert.match(token.href, /^(https?:\/\/|mailto:|tel:|\/)/, text)
      if (token.type === 'text')
        assert.doesNotMatch(token.text, /\*\*|\]\(/, `Broken markup: ${text}`)
    }
})
