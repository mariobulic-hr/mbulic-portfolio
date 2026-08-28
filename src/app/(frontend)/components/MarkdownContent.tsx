import { renderMarkdown } from '@/content/markdown'
import styles from './MarkdownContent.module.css'

/**
 * Renders a markdown body as HTML. Server Component only: the markdown comes from
 * the repo and is processed at build time, so nothing is parsed in the browser.
 */
export default async function MarkdownContent({ markdown }: { markdown: string }) {
  if (!markdown?.trim()) return null

  const html = await renderMarkdown(markdown)

  return <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html }} />
}
