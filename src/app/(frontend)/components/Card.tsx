import Link from 'next/link'
import styles from './Card.module.css'
import { isAgencyWork, type Project } from '@/content'
import { excerptFromMarkdown, truncateAtWord } from '@/app/lib/utils'

const MAX_VISIBLE_TECHNOLOGIES = 3

/** "2021" for a single year, "2021 - 2025" across a range. */
const yearRange = (start: string, end: string): string => {
  const from = new Date(start).getFullYear()
  const to = new Date(end).getFullYear()
  return Number.isNaN(from) ? '' : from === to || Number.isNaN(to) ? `${from}` : `${from} - ${to}`
}

const Card = ({ projects }: { projects: Project[] }) => {
  return projects.map((project) => {
    const visible = project.technologies.slice(0, MAX_VISIBLE_TECHNOLOGIES)
    const remaining = project.technologies.length - visible.length
    const excerpt = truncateAtWord(excerptFromMarkdown(project.markdown, project.subtitle), 110)

    return (
      <Link key={project.slug} href={`/projects/${project.slug}`} className={styles.projectCard}>
        <div className={styles.projectMeta}>
          <span className={styles.projectRole}>{project.role}</span>
          <span className={styles.projectYears}>
            {yearRange(project.timeStart, project.timeEnd)}
          </span>
        </div>

        <h3 className={styles.projectTitle}>{project.title}</h3>
        <span className={styles.projectEngagement}>
          {isAgencyWork(project) ? 'Agency contract' : 'Client work'}
        </span>
        <p className={styles.projectExcerpt}>{excerpt}</p>

        {visible.length > 0 && (
          <ul className={styles.projectTech}>
            {visible.map((tech) => (
              <li key={tech} className={styles.projectTechItem}>
                {tech}
              </li>
            ))}
            {remaining > 0 && (
              <li className={`${styles.projectTechItem} ${styles.projectTechMore}`}>
                +{remaining}
              </li>
            )}
          </ul>
        )}

        <span className={styles.projectLink} aria-hidden="true">
          View project
        </span>
      </Link>
    )
  })
}

export default Card
