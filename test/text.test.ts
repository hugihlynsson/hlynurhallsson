import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { Block } from '../content/types'
import { parseRichText, plainText } from '../lib/rich-text'
import { describe, firstImage } from '../lib/text'

test('parses bold, links and line breaks', () => {
  assert.deepEqual(parseRichText('a **b** [c](https://d.is)\ne'), [
    { type: 'text', text: 'a ' },
    { type: 'bold', text: 'b' },
    { type: 'text', text: ' ' },
    { type: 'link', text: 'c', href: 'https://d.is' },
    { type: 'break' },
    { type: 'text', text: 'e' },
  ])
})

test('supports parentheses in and around links', () => {
  assert.deepEqual(parseRichText('([a](https://b.is/c_(d)))'), [
    { type: 'text', text: '(' },
    { type: 'link', text: 'a', href: 'https://b.is/c_(d)' },
    { type: 'text', text: ')' },
  ])
})

test('keeps unsupported markup as text', () => {
  for (const text of ['*a*', '**a', '[a]', '[a] (b)', '(c. Name)'])
    assert.deepEqual(parseRichText(text), [{ type: 'text', text }])
  assert.deepEqual(parseRichText(''), [])
})

test('plainText strips markup and collapses whitespace', () => {
  assert.equal(plainText(' **a**\n\n[b](https://c.is)  d '), 'a b d')
})

test('describe joins text blocks and prefers English', () => {
  const blocks: Block[] = [
    { type: 'title', text: 'Title' },
    { type: 'text', text: 'One' },
    {
      type: 'columns',
      columns: [
        { lang: 'de', blocks: [{ type: 'text', text: 'zwei' }] },
        { blocks: [{ type: 'text', text: 'two' }] },
      ],
    },
  ]
  assert.equal(describe(blocks), 'One two')
  assert.equal(describe([]), undefined)
})

test('describe uses the first language when there is no English', () => {
  const blocks: Block[] = [
    { type: 'text', text: 'einn' },
    { type: 'text', lang: 'de', text: 'zwei' },
    { type: 'text', text: 'þrír' },
  ]
  assert.equal(describe(blocks, 'is'), 'einn þrír')
})

test('describe cuts long text at a word boundary', () => {
  assert.equal(
    describe([{ type: 'text', text: 'one two three' }], 'en', 9),
    'one two…'
  )
})

test('firstImage finds the first image block', () => {
  const image = { src: '/a.jpg', width: 1, height: 1 }
  assert.equal(
    firstImage([
      { type: 'text', text: 'a' },
      { type: 'image', image },
    ]),
    image
  )
  assert.equal(firstImage([]), undefined)
})
