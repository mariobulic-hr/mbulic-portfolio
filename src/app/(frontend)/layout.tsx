import './styles.css'
import { MobileMenuProvider } from './context/Context'
import { Metadata } from 'next'
import Script from 'next/script'
import { Mona_Sans } from 'next/font/google'
import Navigation from './components/navigation/Navigation'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import { siteConfig } from '@/app/lib/site'
import { JsonLd, personSchema, websiteSchema } from '@/app/lib/structured-data'

const monaSans = Mona_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-mona-sans',
})

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    'Mario Bulic',
    'full-stack developer',
    'Next.js developer',
    'React developer',
    'React Native developer',
    'TypeScript',
    'freelance developer Croatia',
    'web developer Split',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/mbulic.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={monaSans.variable}>
      <body suppressHydrationWarning>
        <MobileMenuProvider>
          <Navigation />
          <main className="wrapper">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </MobileMenuProvider>
        <JsonLd data={personSchema()} />
        <JsonLd data={websiteSchema()} />
        <Script
          defer
          src="https://analytics.shogun.enterprises/script.js"
          data-website-id="db1094d7-456f-4016-8eaa-f00ae7424280"
        />
      </body>
    </html>
  )
}
