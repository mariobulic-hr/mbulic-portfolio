import type { Metadata } from 'next'
import { Projects } from '../components/Projects'
import { JsonLd, breadcrumbSchema } from '@/app/lib/structured-data'
import { absoluteUrl } from '@/app/lib/site'

const PAGE_DESCRIPTION =
  'Web and mobile products I have built, from a TripAdvisor feature team to full platforms shipped solo. Next.js, React, React Native, TypeScript.'

export const metadata: Metadata = {
  title: 'Projects',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Projects | Mario Bulic',
    description: PAGE_DESCRIPTION,
    url: absoluteUrl('/projects'),
    type: 'website',
  },
}

export default function ProjectsPage() {
  return (
    <div className="page-container container">
      <Projects isHomePage={false} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ])}
      />
    </div>
  )
}
