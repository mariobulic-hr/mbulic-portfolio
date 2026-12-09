import Link from 'next/link'
import strings from '@/app/lib/strings'
import styles from './Services.module.css'
import type { Service } from '@/content'

export function Services({ services }: { services: Service[] }) {
  if (services.length === 0) {
    return null
  }

  return (
    <section id="services" className={`${styles.servicesSection} spacing-top`}>
      <h2>{strings.services.title}</h2>
      <p className={styles.servicesIntro}>{strings.services.intro}</p>
      <ul className={styles.servicesGrid}>
        {services.map((service) => (
          <li key={service.title} className={styles.serviceCard}>
            <h3 className={styles.serviceTitle}>{service.title}</h3>
            <p className={styles.serviceForWho}>{service.forWho}</p>
            <p className={styles.serviceDeliverable}>{service.deliverable}</p>
            <p className={styles.serviceEngagement}>{service.engagement}</p>
          </li>
        ))}
      </ul>
      <p className={styles.servicesCta}>
        <Link href="/contact" className={styles.servicesCtaLink}>
          {strings.services.cta}
        </Link>
      </p>
    </section>
  )
}
