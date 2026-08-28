import homepageData from './homepage.json'
import { readCollection, type MarkdownEntry } from './markdown'

type ProjectFrontmatter = {
  title: string
  subtitle: string
  role: string
  timeStart: string
  timeEnd: string
  projectURL: string | null
  githubURL: string | null
  technologies: string[]
  updatedAt: string
}

type StoryFrontmatter = {
  title: string
  subtitle: string
  publishedDate: string
  updatedAt: string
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

export type Homepage = {
  title: string
  description: string
  techStack: string[]
}

const flatten = <T>(entry: MarkdownEntry<T>) => ({
  slug: entry.slug,
  markdown: entry.markdown,
  ...entry.frontmatter,
})

const projects: Project[] = readCollection<ProjectFrontmatter>('projects').map(flatten)
const stories: Story[] = readCollection<StoryFrontmatter>('stories').map(flatten)

// Newest first, matching the previous sort on the projects grid.
const byStartDateDesc = (a: Project, b: Project) =>
  new Date(b.timeStart).getTime() - new Date(a.timeStart).getTime()

const byPublishedDateDesc = (a: Story, b: Story) =>
  new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()

export const getHomepage = (): Homepage => homepageData as Homepage

export const getProjects = (limit?: number): Project[] => {
  const sorted = [...projects].sort(byStartDateDesc)
  return typeof limit === 'number' ? sorted.slice(0, limit) : sorted
}

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug)

export const getStories = (): Story[] => [...stories].sort(byPublishedDateDesc)

export const getStoryBySlug = (slug: string): Story | undefined =>
  stories.find((story) => story.slug === slug)
