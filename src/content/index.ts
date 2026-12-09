import homepageData from './homepage.json'
import { readCollection, readSingle, type MarkdownEntry } from './markdown'

/**
 * `draft` keeps an entry in the repo but off the site: it is excluded from the
 * indexes, the sitemap, and `generateStaticParams`, so no route is built for it.
 * Frontmatter may omit it — anything that is not the literal `draft` is published.
 */
export type Status = 'published' | 'draft'

/**
 * How the work was contracted. `direct` is a client who commissioned the work
 * from Mario / Šogun; `agency` is embedded work for an end client through an
 * agency; `own` is a product Mario built for himself. Omitted means `direct`.
 */
export type Engagement = 'direct' | 'agency' | 'own'

type ProjectFrontmatter = {
  title: string
  subtitle: string
  engagement?: Engagement
  role: string
  timeStart: string
  timeEnd: string
  projectURL: string | null
  githubURL: string | null
  technologies: string[]
  updatedAt: string
  status?: Status
}

type StoryFrontmatter = {
  title: string
  subtitle: string
  publishedDate: string
  updatedAt: string
  status?: Status
}

/** Frontmatter fields are hoisted onto the entry, with the body kept as raw markdown. */
export type Project = ProjectFrontmatter & {
  slug: string
  markdown: string
}

export type Story = StoryFrontmatter & {
  slug: string
  markdown: string
}

export type Service = {
  title: string
  forWho: string
  deliverable: string
  engagement: string
}

export type Homepage = {
  /** Short greeting line above the headline. */
  intro: string
  /** The pitch; this is the h1. */
  title: string
  description: string
  /** One sentence of track record shown under the CTA. */
  proof: string
  /** Employers and clients, newest/biggest first, shown as plain text. */
  clients: string[]
  techStack: string[]
  services: Service[]
}

const flatten = <T>(entry: MarkdownEntry<T>) => ({
  slug: entry.slug,
  markdown: entry.markdown,
  ...entry.frontmatter,
})

const projects: Project[] = readCollection<ProjectFrontmatter>('projects').map(flatten)
const stories: Story[] = readCollection<StoryFrontmatter>('stories').map(flatten)

const isPublished = (entry: { status?: Status }) => entry.status !== 'draft'

/**
 * Drafts stay readable by direct URL in `pnpm dev` so a work-in-progress can be
 * previewed, but a production build never resolves one: they are absent from
 * `generateStaticParams`, so no page exists to request.
 */
const isVisible = (entry: { status?: Status }) =>
  isPublished(entry) || process.env.NODE_ENV === 'development'

// Newest first, matching the previous sort on the projects grid.
const byStartDateDesc = (a: Project, b: Project) =>
  new Date(b.timeStart).getTime() - new Date(a.timeStart).getTime()

const byPublishedDateDesc = (a: Story, b: Story) =>
  new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()

export const getHomepage = (): Homepage => homepageData as Homepage

type AboutFrontmatter = { title: string; updatedAt: string }

/** The About page: a single markdown file, not part of any collection. */
export const getAbout = () => flatten(readSingle<AboutFrontmatter>('about.md'))

export const getProjects = (limit?: number): Project[] => {
  const sorted = projects.filter(isPublished).sort(byStartDateDesc)
  return typeof limit === 'number' ? sorted.slice(0, limit) : sorted
}

export const isAgencyWork = (project: Project) => project.engagement === 'agency'

export const engagementLabel = (project: Project): string => {
  switch (project.engagement) {
    case 'agency':
      return 'Agency contract'
    case 'own':
      return 'Own product'
    default:
      return 'Client work'
  }
}

/**
 * Homepage order: direct client work first (what a prospective client is
 * buying), agency engagements after it, each group newest first.
 */
export const getFeaturedProjects = (limit: number): Project[] => {
  const all = getProjects()
  return [...all.filter((p) => !isAgencyWork(p)), ...all.filter(isAgencyWork)].slice(0, limit)
}

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.filter(isVisible).find((project) => project.slug === slug)

export const getStories = (): Story[] => stories.filter(isPublished).sort(byPublishedDateDesc)

export const getStoryBySlug = (slug: string): Story | undefined =>
  stories.filter(isVisible).find((story) => story.slug === slug)
