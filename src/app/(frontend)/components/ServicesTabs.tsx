'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import strings from '@/app/lib/strings'
import { siteConfig, whatsappUrl } from '@/app/lib/site'
import styles from './Services.module.css'
import type { Service } from '@/content'

/** "01".."99": the tab list and the panels share the same numbering. */
const number = (index: number) => String(index + 1).padStart(2, '0')

/**
 * Desktop: a tab list on the left and one panel on the right; panels are
 * stacked in the same grid cell and crossfaded with CSS, so no layout shift.
 * Mobile: the tab list is hidden, the panels become a scroll-snap row and the
 * dots below follow the scroll position.
 */
export default function ServicesTabs({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0)
  // The section renders once per page, so static ids are safe and, unlike
  // useId, identical on server and client (the tree under PageTransition
  // differs between the two renders and made useId drift).
  const baseId = 'services'
  const trackRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Keep `active` in step with whichever panel is in view when the row is swiped.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const panels = Array.from(track.children) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(panels.indexOf(visible.target as HTMLElement))
      },
      { root: track, threshold: 0.6 },
    )
    panels.forEach((panel) => observer.observe(panel))
    return () => observer.disconnect()
  }, [])

  const select = (index: number, scroll = true) => {
    setActive(index)
    if (!scroll) return
    const panel = trackRef.current?.children[index] as HTMLElement | undefined
    // On desktop the track is a grid, so scrollIntoView is a no-op there.
    panel?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = services.length - 1
    const next =
      event.key === 'ArrowDown' || event.key === 'ArrowRight'
        ? (index + 1) % services.length
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
          ? (index - 1 + services.length) % services.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null
    if (next === null) return
    event.preventDefault()
    select(next, false)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className={styles.tabs}>
      <div className={styles.tabList} role="tablist" aria-orientation="vertical">
        {services.map((service, index) => {
          const selected = index === active
          return (
            <button
              key={service.title}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              className={`${styles.tab} ${selected ? styles.tabActive : ''}`}
              onClick={() => select(index, false)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className={styles.tabNumber} aria-hidden="true">
                {number(index)}
              </span>
              <span className={styles.tabText}>
                <span className={styles.tabTitle}>{service.title}</span>
                <span className={styles.tabForWho}>{service.forWho}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className={styles.track} ref={trackRef}>
        {services.map((service, index) => {
          const selected = index === active
          return (
            <article
              key={service.title}
              role="tabpanel"
              id={`${baseId}-panel-${index}`}
              aria-labelledby={`${baseId}-tab-${index}`}
              aria-hidden={!selected}
              className={`${styles.panel} ${selected ? styles.panelActive : ''}`}
            >
              <span className={styles.panelNumber} aria-hidden="true">
                {number(index)}
              </span>
              <h3 className={styles.panelTitle}>{service.title}</h3>
              <p className={styles.panelForWho}>{service.forWho}</p>
              <p className={styles.panelDeliverable}>{service.deliverable}</p>
              <p className={styles.panelEngagement}>{service.engagement}</p>
              <div className={styles.panelActions}>
                <Link
                  href="/contact"
                  className={styles.panelCta}
                  tabIndex={selected ? 0 : -1}
                >
                  {strings.services.cta}
                </Link>
                {siteConfig.contact.whatsapp && (
                  <a
                    href={whatsappUrl(siteConfig.contact.whatsapp)}
                    className={styles.panelWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={selected ? 0 : -1}
                  >
                    {strings.services.whatsapp}
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>

      <div className={styles.dots} role="tablist" aria-label="Services">
        {services.map((service, index) => (
          <button
            key={service.title}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={service.title}
            className={`${styles.dot} ${index === active ? styles.dotActive : ''}`}
            onClick={() => select(index)}
          />
        ))}
      </div>
    </div>
  )
}
