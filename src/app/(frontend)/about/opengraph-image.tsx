import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/app/lib/og'

export const alt = 'About Mario Bulic'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    eyebrow: 'About',
    title: 'One developer who takes responsibility for the whole product.',
    meta: 'Split, Croatia. Šogun Enterprises.',
  })
}
