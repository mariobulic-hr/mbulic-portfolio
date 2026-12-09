import {
  EnvelopeSimple,
  WhatsappLogo,
  CalendarCheck,
  LinkedinLogo,
} from '@phosphor-icons/react/dist/ssr'
import type { Icon } from '@phosphor-icons/react'
import strings from '@/app/lib/strings'
import { siteConfig } from '@/app/lib/site'
import styles from './ContactOptions.module.css'

const whatsappUrl = (number: string) => `https://wa.me/${number.replace(/[^\d]/g, '')}`

/** Direct ways to reach Mario, for people who will not fill in a four-step form. */
const ContactOptions = () => {
  const { email, whatsapp, booking } = siteConfig.contact
  const { linkedin } = siteConfig.social

  type Option = { label: string; value: string | null; href: string; Icon: Icon }
  const options: Option[] = []
  if (email) {
    options.push({ label: strings.contact.email, value: email, href: `mailto:${email}`, Icon: EnvelopeSimple })
  }
  if (whatsapp) {
    options.push({
      label: strings.contact.whatsapp,
      value: whatsapp,
      href: whatsappUrl(whatsapp),
      Icon: WhatsappLogo,
    })
  }
  if (booking) {
    options.push({ label: strings.contact.booking, value: null, href: booking, Icon: CalendarCheck })
  }
  if (linkedin) {
    options.push({ label: strings.contact.linkedin, value: null, href: linkedin, Icon: LinkedinLogo })
  }

  if (options.length === 0) {
    return null
  }

  return (
    <aside className={styles.contactOptions} aria-labelledby="direct-contact-title">
      <h2 id="direct-contact-title" className={styles.contactOptionsTitle}>
        {strings.contact.directTitle}
      </h2>
      <p className={styles.contactOptionsIntro}>{strings.contact.directIntro}</p>
      <ul className={styles.contactOptionsList}>
        {options.map(({ label, value, href, Icon }) => {
          const external = href.startsWith('http')
          return (
            <li key={href}>
              <a
                href={href}
                className={styles.contactOption}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon size={20} weight="regular" aria-hidden="true" />
                <span className={styles.contactOptionLabel}>{label}</span>
                {value && <span className={styles.contactOptionValue}>{value}</span>}
              </a>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default ContactOptions
