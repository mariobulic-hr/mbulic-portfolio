import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/app/lib/og'

export const alt = 'Contact Mario Bulic'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    eyebrow: 'Contact',
    title: 'Tell me about your project.',
    meta: 'Scope and estimate, usually within a couple of days.',
  })
}
