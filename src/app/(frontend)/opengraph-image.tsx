import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/app/lib/og'
import { siteConfig } from '@/app/lib/site'

export const alt = siteConfig.title
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    title: 'I build fast, well-made web and mobile products.',
    meta: `${siteConfig.location.city}, ${siteConfig.location.country}`,
  })
}
