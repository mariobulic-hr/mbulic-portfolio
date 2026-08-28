import { notFound } from 'next/navigation'
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/app/lib/og'
import { getProjectBySlug, getProjects } from '@/content'

export const alt = 'Project'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return renderOgImage({
    eyebrow: 'Project',
    title: project.title,
    meta: project.role,
  })
}
