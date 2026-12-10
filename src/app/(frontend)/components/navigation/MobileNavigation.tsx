'use client'

import { useMobileMenu } from '../../context/Context'
import styles from './MobileNavigation.module.css'
import Link from 'next/link'
import { GithubLogo, LinktreeLogo, LinkedinLogo, WhatsappLogo } from '@phosphor-icons/react'
import { siteConfig, whatsappUrl } from '@/app/lib/site'
import { usePathname } from 'next/navigation'

const MobileNavigation = () => {
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useMobileMenu()
  const pathname = usePathname()

  const closeDrawer = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <div
        className={`${styles.overlay} ${isMobileMenuOpen ? styles.overlayOpen : ''}`}
        onClick={closeDrawer}
      />

      <div className={`${styles.drawer} ${isMobileMenuOpen ? styles.drawerOpen : ''}`}>
        <nav className={styles.nav}>
          <Link href="/" className={pathname === '/' ? styles.active : ''} onClick={closeDrawer}>
            Home
          </Link>
          <Link
            href="/projects"
            className={pathname === '/projects' ? styles.active : ''}
            onClick={closeDrawer}
          >
            Projects
          </Link>
          <Link
            href="/stories"
            className={pathname.startsWith('/stories') ? styles.active : ''}
            onClick={closeDrawer}
          >
            Stories
          </Link>
          <Link
            href="/about"
            className={pathname === '/about' ? styles.active : ''}
            onClick={closeDrawer}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={pathname === '/contact' ? styles.active : ''}
            onClick={closeDrawer}
          >
            Contact
          </Link>
          <div className={styles.socialLinks}>
            {siteConfig.contact.whatsapp && (
              <Link
                href={whatsappUrl(siteConfig.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message me on WhatsApp"
              >
                <WhatsappLogo size={32} />
              </Link>
            )}
            <Link
              href="https://github.com/mariobulic-hr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Github profile"
            >
              <GithubLogo size={32} />
            </Link>
            <Link
              href="https://linkedin.com/in/mariobulic"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LinkedIn profile"
            >
              <LinkedinLogo size={32} />
            </Link>
            <Link
              href="https://linktr.ee/mariobulic"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Linktree profile"
            >
              <LinktreeLogo size={32} />
            </Link>
          </div>
        </nav>
      </div>
    </>
  )
}

export default MobileNavigation
