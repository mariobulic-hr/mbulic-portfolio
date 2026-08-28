import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/app/lib/og'

export const alt = 'Projects by Mario Bulic'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    eyebrow: 'Projects',
    title: 'Selected work.',
    meta: 'Web and mobile products built with Next.js, React, and TypeScript.',
  })
}
