import styles from './Projects.module.css'
import strings from '@/app/lib/strings'
import Card from './Card'
import { getFeaturedProjects, getProjects } from '@/content'

export function Projects({ isHomePage }: { isHomePage: boolean }) {
  const projects = isHomePage ? getFeaturedProjects(6) : getProjects()

  if (projects.length === 0) {
    return null
  }

  return (
    <div id="projects" className={`${styles.projectsSection} ${isHomePage ? 'spacing-top' : ''}`}>
      {isHomePage ? (
        <h2>{strings.projects.homepageTitle}</h2>
      ) : (
        <h1>{strings.projects.pageTitle}</h1>
      )}
      <div className={styles.projectsGrid}>
        <Card projects={projects} />
      </div>
    </div>
  )
}
