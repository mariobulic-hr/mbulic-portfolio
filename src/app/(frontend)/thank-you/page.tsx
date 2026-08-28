import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

type PageProps = {
  searchParams: Promise<{
    name?: string
  }>
}

export const metadata: Metadata = {
  title: 'Thank you',
  description: 'Your enquiry has been sent.',
  robots: { index: false, follow: false },
}

const ThankYouPage = async ({ searchParams }: PageProps) => {
  const { name } = await searchParams
  const greeting = name ? `Thanks, ${name}.` : 'Thanks.'

  return (
    <div className="page-container container">
      <h1>{greeting}</h1>
      <div className={styles.thankYouContent}>
        <p className={styles.lead}>Your enquiry is in my inbox.</p>
        <p>
          I read every one myself and reply within two working days, usually sooner. My answer will
          cover what I think the project needs, a rough estimate, and anything I would want to
          settle before starting.
        </p>
        <p>
          If something is time-sensitive, reply to the confirmation or email{' '}
          <a href="mailto:hello@mariobulic.com">hello@mariobulic.com</a> directly.
        </p>
        <div className={styles.thankYouActions}>
          <Link href="/projects" className={styles.primaryAction}>
            See my work
          </Link>
          <Link href="/stories" className={styles.secondaryAction}>
            Read something
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ThankYouPage
