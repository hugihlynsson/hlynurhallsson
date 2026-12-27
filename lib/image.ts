import { readFileSync } from 'node:fs'
import path from 'node:path'
import { imageSize } from 'image-size'

export interface SizedImage {
  src: string
  width: number
  height: number
}

/**
 * Reads the dimensions of a file in /public so pages can reserve space for it.
 * Fails the build if the file is missing.
 *
 * Uses the file system, so content modules may only be imported by
 * getStaticProps and getStaticPaths, never by components.
 */
export const image = (src: string): SizedImage => {
  const { width, height, orientation } = imageSize(
    readFileSync(path.join(process.cwd(), 'public', src))
  )
  // EXIF orientations 5-8 are rotated by 90 degrees
  const isRotated = orientation !== undefined && orientation >= 5

  return isRotated
    ? { src, width: height, height: width }
    : { src, width, height }
}
