import Image from 'next/image'
import Link from 'next/link'
import strings from '@/app/lib/strings'
import DotAccent from './DotAccent'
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
          <h1>
            {strings.homepage.hi}
            <DotAccent />
            {homepageData?.title}
          </h1>
          <p>{homepageData?.description}</p>
          <p className={styles.heroSectionCompany}>{homepageData?.company}</p>
          <div className={styles.heroSectionLinks}>
            <Link href="/contact" className={styles.heroSectionLink}>
              {strings.homepage.quote}
            </Link>
            <Link href="/stories/introduction" className={styles.heroSectionLinkSecondary}>
              {strings.homepage.about}
            </Link>
          </div>
          <p className={styles.heroSectionAside}>
            Or{' '}
            <a href="/MarioBulicResume.pdf" download="MarioBulicResume.pdf">
              download my resume
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
