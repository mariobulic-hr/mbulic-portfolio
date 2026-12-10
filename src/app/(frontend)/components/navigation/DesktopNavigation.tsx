'use client'

import Link from 'next/link'
import { GithubLogo, LinktreeLogo, LinkedinLogo, WhatsappLogo } from '@phosphor-icons/react'
import { siteConfig, whatsappUrl } from '@/app/lib/site'
import styles from './DesktopNavigation.module.css'

const DesktopNavigation = () => {
  return (
    <ul className={styles.navigationList}>
      <li className={styles.navigationItem}>
        <Link href="/">Home</Link>
      </li>
      <li className={styles.navigationItem}>
        <Link href="/projects">Projects</Link>
      </li>
      <li className={styles.navigationItem}>
        <Link href="/stories">Stories</Link>
      </li>
      <li className={styles.navigationItem}>
        <Link href="/about">About</Link>
      </li>
      <li className={styles.navigationItem}>
        <Link href="/contact">Contact</Link>
      </li>
      {siteConfig.contact.whatsapp && (
        <li className={styles.navigationItem}>
          <a
            href={whatsappUrl(siteConfig.contact.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message me on WhatsApp"
          >
            <WhatsappLogo size={32} />
          </a>
        </li>
      )}
      <li className={styles.navigationItem}>
        <a
          href="https://github.com/mariobulic-hr"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <GithubLogo size={32} />
        </a>
      </li>
      <li className={styles.navigationItem}>
        <a
          href="https://linkedin.com/in/mariobulic"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <LinkedinLogo size={32} />
        </a>
      </li>
      <li className={styles.navigationItem}>
        <a
          href="https://linktr.ee/mariobulic"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Linktree profile"
        >
          <LinktreeLogo size={32} />
        </a>
      </li>
    </ul>
  )
}

export default DesktopNavigation
