import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/app/lib/og'

export const alt = 'Stories by Mario Bulic'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    eyebrow: 'Stories',
    title: 'Notes on building for the web.',
    meta: 'Architecture decisions, migrations, and the trade-offs behind them.',
  })
}
