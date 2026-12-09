import strings from '@/app/lib/strings'
import styles from './Services.module.css'
import ServicesTabs from './ServicesTabs'
import type { Service } from '@/content'

/**
 * Full-width band between the hero and the work grid. The interactive part
 * (tabs on desktop, swipeable row on mobile) lives in the client component.
 */
export function Services({ services }: { services: Service[] }) {
  if (services.length === 0) {
    return null
  }

  return (
    <section id="services" className={styles.band} aria-labelledby="services-title">
      <div className={`${styles.inner} container`}>
        <div className={styles.heading}>
          <h2 id="services-title">{strings.services.title}</h2>
          <p className={styles.intro}>{strings.services.intro}</p>
        </div>
        <ServicesTabs services={services} />
      </div>
    </section>
  )
}
