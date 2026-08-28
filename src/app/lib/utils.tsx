import { markdownToPlainText, markdownToProse } from '@/content/markdown'

export const formatDateToMonthYear = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

export const formatDateLong = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/** Truncates at a word boundary so meta descriptions do not end mid-word. */
export const truncateAtWord = (text: string, maxLength = 160): string => {
  if (text.length <= maxLength) return text
  const clipped = text.slice(0, maxLength)
  const lastSpace = clipped.lastIndexOf(' ')
  return `${(lastSpace > 0 ? clipped.slice(0, lastSpace) : clipped).replace(/[.,;:]$/, '')}...`
}

/**
 * Meta description derived from a markdown body, falling back to a provided string.
 * Headings are excluded so the excerpt opens on real prose, not a section label.
 */
export const excerptFromMarkdown = (markdown: string | undefined, fallback: string) => {
  const text = markdownToProse(markdown ?? '') || markdownToPlainText(markdown ?? '')
  return text ? truncateAtWord(text) : fallback
}

const WORDS_PER_MINUTE = 200

export const readingTimeMinutes = (markdown?: string): number => {
  const words = markdownToPlainText(markdown ?? '').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}
