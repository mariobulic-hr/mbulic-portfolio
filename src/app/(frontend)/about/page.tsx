import type { Metadata } from 'next'
import MarkdownContent from '@/app/(frontend)/components/MarkdownContent'
import { getAbout } from '@/content'
import { excerptFromMarkdown } from '@/app/lib/utils'
import { JsonLd, breadcrumbSchema } from '@/app/lib/structured-data'
import { absoluteUrl } from '@/app/lib/site'
import styles from './page.module.css'

const about = getAbout()
const description = excerptFromMarkdown(about.markdown, about.title)

export const metadata: Metadata = {
  title: about.title,
  description,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `${about.title} | Mario Bulic`,
    description,
    url: absoluteUrl('/about'),
    type: 'profile',
  },
}

const AboutPage = () => {
  return (
    <article className="page-container container">
      <h1>{about.title}</h1>
      <div className={styles.aboutContent}>
        <MarkdownContent markdown={about.markdown} />
      </div>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
    </article>
  )
}

export default AboutPage
