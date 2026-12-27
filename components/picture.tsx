import Image from 'next/image'

import type { SizedImage } from '../lib/image'

// The page is at most 880px wide with 16px padding on each side
const MAX_WIDTH = 848

interface Props {
  image: SizedImage
  alt: string
  /** Load right away. Use for images at the top of the page. */
  eager?: boolean
}

const Picture = ({ image, alt, eager = false }: Props) => {
  const width = Math.min(image.width, MAX_WIDTH)

  return (
    <Image
      {...image}
      alt={alt}
      sizes={`(max-width: ${width + 32}px) 100vw, ${width}px`}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
    />
  )
}

export default Picture
