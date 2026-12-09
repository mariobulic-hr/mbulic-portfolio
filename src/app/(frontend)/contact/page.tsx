import type { Metadata } from 'next'
import QuoteForm from '@/app/(frontend)/components/form-elements/QuoteForm'
import { JsonLd, breadcrumbSchema } from '@/app/lib/structured-data'
import { absoluteUrl } from '@/app/lib/site'
import ContactOptions from '@/app/(frontend)/components/ContactOptions'
import styles from './page.module.css'

const PAGE_DESCRIPTION =
  'Tell me what you are building. I reply to every enquiry within two working days with a scope and an estimate.'

export const metadata: Metadata = {
  title: 'Contact',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact | Mario Bulic',
    description: PAGE_DESCRIPTION,
    url: absoluteUrl('/contact'),
    type: 'website',
  },
}

const ContactPage = () => {
  return (
    <div className="page-container container">
      <h1>Start a project</h1>
      <p className={styles.contactIntro}>
        Four short steps. I reply to every enquiry within two working days with what I think the
        project needs and a rough estimate.
      </p>
      <ContactOptions />
      <QuoteForm />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
    </div>
  )
}

export default ContactPage
