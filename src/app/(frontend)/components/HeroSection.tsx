import Image from 'next/image'
import Link from 'next/link'
import strings from '@/app/lib/strings'
import styles from './HeroSection.module.css'
import type { Homepage } from '@/content'

const HeroSection = ({ homepageData }: { homepageData: Homepage }) => {
  return (
    <div className={`${styles.heroSection} container`}>
      <div className={styles.heroSectionContent}>
        <div className={styles.heroSectionImage}>
          <Image
            src="/images/mariobulic.jpeg"
            alt="Mario Bulic"
            width={400}
            height={400}
            priority
            quality={90}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top',
            }}
          />
        </div>
        <div className={styles.heroSectionDescription}>
          <p className={styles.heroSectionIntro}>{homepageData.intro}</p>
          <h1>{homepageData.title}</h1>
          <p className={styles.heroSectionLead}>{homepageData.description}</p>
          <div className={styles.heroSectionLinks}>
            <Link href="/contact" className={styles.heroSectionLink}>
              {strings.homepage.quote}
            </Link>
            <span className={styles.heroSectionAside}>
              <Link href="/stories/introduction">{strings.homepage.about}</Link>
              {' · '}
              <a href="/MarioBulicResume.pdf" download="MarioBulicResume.pdf">
                {strings.homepage.resume}
              </a>
            </span>
          </div>
          <p className={styles.heroSectionProof}>{homepageData.proof}</p>
          {homepageData.clients.length > 0 && (
            <ul className={styles.heroSectionClients} aria-label="Employers and clients">
              {homepageData.clients.map((client) => (
                <li key={client}>{client}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default HeroSection
