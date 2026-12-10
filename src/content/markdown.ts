import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings, { type Options as AutolinkOptions } from 'rehype-autolink-headings'
import rehypePrettyCode, { type Options as PrettyCodeOptions } from 'rehype-pretty-code'
import rehypeStringify from 'rehype-stringify'

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content')

/**
 * Markdown to HTML, run at build time. Content lives in the repo and every page that
 * uses it is statically prerendered, so this never runs on a request.
 */
const autolinkOptions: AutolinkOptions = {
  behavior: 'wrap',
  properties: { className: ['heading-anchor'] },
}

const prettyCodeOptions: PrettyCodeOptions = {
  theme: 'github-dark-default',
  // Keep whitespace-only lines from collapsing in the rendered block.
  defaultLang: 'text',
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, autolinkOptions)
  .use(rehypePrettyCode, prettyCodeOptions)
  .use(rehypeStringify)

/**
 * HTML comments are author notes. They must not reach the page or the meta
 * description, so they are stripped before both rendering and text extraction.
 */
const stripComments = (markdown: string) => markdown.replace(/<!--[\s\S]*?-->/g, '')

export const renderMarkdown = async (markdown: string): Promise<string> =>
  String(await processor.process(stripComments(markdown)))

/**
 * The body text of a document, ignoring headings. Headings are labels ("Introduction",
 * "Case Study: ..."), so including them makes excerpts open with structural noise.
 */
export const markdownToProse = (markdown: string): string =>
  markdownToPlainText(
    stripComments(markdown)
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/^\s{0,3}#{1,6}\s+.*$/gm, ''),
  )

/** Strips markdown syntax for meta descriptions and read-time counts. */
export const markdownToPlainText = (markdown: string): string =>
  stripComments(markdown)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/^\s*[-*_]{3,}\s*$/gm, ' ')
    .replace(/(\*\*|__|\*|_|~~)/g, '')
    .replace(/\s+/g, ' ')
    .trim()

export type MarkdownEntry<TFrontmatter> = {
  slug: string
  frontmatter: TFrontmatter
  markdown: string
}

/** Reads one .md file in the content folder, e.g. a standalone page. */
export const readSingle = <TFrontmatter>(file: string): MarkdownEntry<TFrontmatter> => {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8')
  const { data, content } = matter(raw)
  return { slug: file.replace(/\.md$/, ''), frontmatter: data as TFrontmatter, markdown: content }
}

/**
 * Reads every .md file in a content subfolder. The slug is the filename, which keeps
 * it unique by construction and makes the route segment obvious from the file tree.
 */
export const readCollection = <TFrontmatter>(folder: string): MarkdownEntry<TFrontmatter>[] => {
  const dir = path.join(CONTENT_DIR, folder)

  if (!fs.existsSync(dir)) return []

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8')
      const { data, content } = matter(raw)
      return {
        slug: file.replace(/\.md$/, ''),
        frontmatter: data as TFrontmatter,
        markdown: content,
      }
    })
}
