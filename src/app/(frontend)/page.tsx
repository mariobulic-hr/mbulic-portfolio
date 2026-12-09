import type { Metadata } from 'next'
import HeroSection from './components/HeroSection'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { getHomepage } from '@/content'
import { siteConfig } from '@/app/lib/site'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    type: 'website',
  },
}

export default function Home() {
  const homepageData = getHomepage()

  return (
    <>
      <HeroSection homepageData={homepageData} />
      <Services services={homepageData.services} />
      <Projects isHomePage={true} />
    </>
  )
}
