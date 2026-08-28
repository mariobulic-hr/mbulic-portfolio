import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Label from '../../components/Label'
import { excerptFromMarkdown, formatDateToMonthYear } from '@/app/lib/utils'
import MarkdownContent from '../../components/MarkdownContent'
import styles from './page.module.css'
import { getProjectBySlug, getProjects } from '@/content'
import { JsonLd, breadcrumbSchema, creativeWorkSchema } from '@/app/lib/structured-data'
import { absoluteUrl } from '@/app/lib/site'

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return { title: 'Project not found' }
  }

  const description = excerptFromMarkdown(
    project.markdown,
    `${project.title}. ${project.role}. Built with ${project.technologies.join(', ')}.`,
  )
  const url = absoluteUrl(`/projects/${project.slug}`)

  return {
    title: project.title,
    description,
    keywords: [...project.technologies],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Mario Bulic`,
      description,
      url,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Mario Bulic`,
      description,
    },
  }
}

const ProjectDetailsPage = async ({ params }: PageProps) => {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const description = excerptFromMarkdown(project.markdown, `${project.title}. ${project.role}.`)

  return (
    <article className="page-container container">
      <header className={styles.projectHeader}>
        <h1>{project.title}</h1>
        <p className={styles.projectHeaderSubtitle}>{project.subtitle}</p>
      </header>

      <div className={`${styles.projectContainer}`}>
        <div className={styles.projectSidebar}>
          <Label label="Role" text={project.role} />
          {project.projectURL && (
            <Label label="Project URL" text={project.projectURL} href={project.projectURL} />
          )}
          {project.githubURL && (
            <Label label="Source" text={project.githubURL} href={project.githubURL} />
          )}
          <Label label="Start date" text={formatDateToMonthYear(project.timeStart)} />
          <Label label="End date" text={formatDateToMonthYear(project.timeEnd)} />
          <Label label="Tech stack" text={project.technologies.join(', ')} />
        </div>
        <div className={styles.projectContent}>
          <MarkdownContent markdown={project.markdown} />
        </div>
      </div>

      <JsonLd data={creativeWorkSchema(project, description)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />
    </article>
  )
}

export default ProjectDetailsPage
