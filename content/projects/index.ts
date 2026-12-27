import type { Project } from '../types'
import { bigInJapan } from './biginjapan'
import { don } from './don'
import { kw } from './kw'
import { minimo } from './minimo'
import { never } from './never'
import { pile } from './pile'

/** Listed in display order. */
export const projects: Project[] = [bigInJapan, never, kw, don, pile, minimo]
