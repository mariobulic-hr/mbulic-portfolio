import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'
import { getStories } from '@/content'
import { excerptFromMarkdown, formatDateLong, readingTimeMinutes } from '@/app/lib/utils'
import { JsonLd, breadcrumbSchema } from '@/app/lib/structured-data'
import { absoluteUrl } from '@/app/lib/site'

const PAGE_DESCRIPTION =
  'Notes on building for the web. Architecture decisions, migrations, and the trade-offs behind them, written up after the fact.'

export const metadata: Metadata = {
  title: 'Stories',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/stories',
  },
  openGraph: {
    title: 'Stories | Mario Bulic',
    description: PAGE_DESCRIPTION,
    url: absoluteUrl('/stories'),
    type: 'website',
  },
}

const StoriesPage = () => {
  const stories = getStories()

  return (
    <div className="page-container container">
      <h1>Stories</h1>
      <p className={styles.storiesIntro}>{PAGE_DESCRIPTION}</p>

      {stories.length === 0 ? (
        <div className={styles.storiesEmpty}>
          <p>Nothing published yet. The first piece is being written.</p>
        </div>
      ) : (
        <ul className={styles.storiesList}>
          {stories.map((story) => (
            <li key={story.slug} className={styles.storyItem}>
              <Link href={`/stories/${story.slug}`} className={styles.storyCard}>
                <h2>{story.title}</h2>
                <div className={styles.storyMeta}>
                  <time dateTime={story.publishedDate}>{formatDateLong(story.publishedDate)}</time>
                  <span className={styles.storyMetaDivider}>/</span>
                  <span>{readingTimeMinutes(story.markdown)} min read</span>
                </div>
                <p className={styles.storyExcerpt}>
                  {excerptFromMarkdown(story.markdown, story.subtitle)}
                </p>
                <span className={styles.storyReadMore}>Read story</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Stories', path: '/stories' },
        ])}
      />
    </div>
  )
}

export default StoriesPage
