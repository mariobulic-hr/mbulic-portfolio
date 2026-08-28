import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import MarkdownContent from '../../components/MarkdownContent'
import styles from './page.module.css'
import { getStories, getStoryBySlug } from '@/content'
import { excerptFromMarkdown, formatDateLong, readingTimeMinutes } from '@/app/lib/utils'
import { JsonLd, blogPostingSchema, breadcrumbSchema } from '@/app/lib/structured-data'
import { absoluteUrl } from '@/app/lib/site'

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return getStories().map((story) => ({ slug: story.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const story = getStoryBySlug(slug)

  if (!story) {
    return { title: 'Story not found' }
  }

  const description = excerptFromMarkdown(story.markdown, story.subtitle)
  const url = absoluteUrl(`/stories/${story.slug}`)

  return {
    title: story.title,
    description,
    alternates: {
      canonical: `/stories/${story.slug}`,
    },
    openGraph: {
      title: story.title,
      description,
      url,
      type: 'article',
      publishedTime: story.publishedDate,
      modifiedTime: story.updatedAt,
      authors: [absoluteUrl('/')],
    },
    twitter: {
      card: 'summary_large_image',
      title: story.title,
      description,
    },
  }
}

const StoriesDetailPage = async ({ params }: PageProps) => {
  const { slug } = await params
  const story = getStoryBySlug(slug)

  if (!story) {
    notFound()
  }

  const description = excerptFromMarkdown(story.markdown, story.subtitle)

  return (
    <article className="page-container container">
      <div className={styles.storyHeader}>
        <h1>{story.title}</h1>
        <div className={styles.storyHeaderMeta}>
          <span>{story.subtitle}</span>
          <div className={styles.storyHeaderDates}>
            <time dateTime={story.publishedDate}>{formatDateLong(story.publishedDate)}</time>
            <span className={styles.storyMetaDivider}>/</span>
            <span>{readingTimeMinutes(story.markdown)} min read</span>
          </div>
        </div>
      </div>
      <div className={styles.storyContent}>
        <MarkdownContent markdown={story.markdown} />
      </div>

      <JsonLd data={blogPostingSchema(story, description)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Stories', path: '/stories' },
          { name: story.title, path: `/stories/${story.slug}` },
        ])}
      />
    </article>
  )
}

export default StoriesDetailPage
