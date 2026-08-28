import { notFound } from 'next/navigation'
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/app/lib/og'
import { formatDateLong } from '@/app/lib/utils'
import { getStories, getStoryBySlug } from '@/content'

export const alt = 'Story'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams() {
  return getStories().map((story) => ({ slug: story.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const story = getStoryBySlug(slug)

  if (!story) {
    notFound()
  }

  return renderOgImage({
    eyebrow: 'Story',
    title: story.title,
    meta: formatDateLong(story.publishedDate),
  })
}
