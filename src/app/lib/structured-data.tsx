import { absoluteUrl, siteConfig, socialProfiles } from './site'
import type { Project, Story } from '@/content'

/**
 * Renders a JSON-LD block. Next.js escapes the `<` in `</script>` sequences via
 * JSON.stringify, so the payload is safe as long as it comes from our own content.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export const personSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': absoluteUrl('/#person'),
  name: siteConfig.name,
  url: siteConfig.url,
  image: absoluteUrl('/images/mariobulic.jpeg'),
  jobTitle: siteConfig.jobTitle,
  description: siteConfig.description,
  worksFor: {
    '@type': 'Organization',
    name: siteConfig.company,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: siteConfig.location.city,
    addressCountry: siteConfig.location.countryCode,
  },
  sameAs: socialProfiles,
})

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  url: siteConfig.url,
  name: siteConfig.title,
  description: siteConfig.description,
  publisher: { '@id': absoluteUrl('/#person') },
  inLanguage: 'en',
})

export const blogPostingSchema = (story: Story, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': absoluteUrl(`/stories/${story.slug}#article`),
  headline: story.title,
  description,
  datePublished: story.publishedDate,
  dateModified: story.updatedAt,
  author: { '@id': absoluteUrl('/#person') },
  publisher: { '@id': absoluteUrl('/#person') },
  mainEntityOfPage: absoluteUrl(`/stories/${story.slug}`),
  image: absoluteUrl(`/stories/${story.slug}/opengraph-image`),
  inLanguage: 'en',
})

export const creativeWorkSchema = (project: Project, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  '@id': absoluteUrl(`/projects/${project.slug}#work`),
  name: project.title,
  description,
  creator: { '@id': absoluteUrl('/#person') },
  dateCreated: project.timeStart,
  dateModified: project.updatedAt,
  keywords: project.technologies.join(', '),
  url: project.projectURL ?? absoluteUrl(`/projects/${project.slug}`),
  inLanguage: 'en',
})

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
})
