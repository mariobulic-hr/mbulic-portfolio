'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const DRAFT_TTL_MS = 7 * 24 * 60 * 60 * 1000 // 7 days
const SAVE_DEBOUNCE_MS = 400

type Draft<T> = {
  savedAt: number
  step: number
  values: T
}

type UseFormDraftOptions<T> = {
  key: string
  /** Read the current values to persist. Called on a debounce, not every render. */
  getValues: () => T
  step: number
}

type UseFormDraftResult<T> = {
  /** The restored draft, or null. Resolved after mount, so it is null on first render. */
  restored: Draft<T> | null
  /** True once the initial read has run, so the UI can avoid flashing a restore notice. */
  ready: boolean
  clear: () => void
  discard: () => void
}

const isBrowser = () => typeof window !== 'undefined'

/**
 * Persists an in-progress form to localStorage so a reload or accidental navigation
 * does not lose the user's answers.
 *
 * Storage is best-effort: private browsing and blocked site data both throw on access,
 * and the form must keep working when they do, so every call is guarded.
 */
export function useFormDraft<T extends object>({
  key,
  getValues,
  step,
}: UseFormDraftOptions<T>): UseFormDraftResult<T> {
  const [restored, setRestored] = useState<Draft<T> | null>(null)
  const [ready, setReady] = useState(false)
  const clearedRef = useRef(false)

  /**
   * Read the stored draft. Runs in an effect rather than during render because
   * localStorage does not exist on the server and the first client render must
   * match the server output.
   */
  useEffect(() => {
    let draft: Draft<T> | null = null

    try {
      const raw = window.localStorage.getItem(key)
      if (raw) {
        const parsed = JSON.parse(raw) as Draft<T>
        if (parsed?.values && Date.now() - parsed.savedAt < DRAFT_TTL_MS) {
          draft = parsed
        } else {
          window.localStorage.removeItem(key)
        }
      }
    } catch {
      // Corrupt JSON or storage unavailable. Start clean.
    }

    // Deferred so the state update lands outside the effect's synchronous pass.
    const id = window.setTimeout(() => {
      if (draft) setRestored(draft)
      setReady(true)
    }, 0)

    return () => window.clearTimeout(id)
  }, [key])

  // Debounced write so typing does not hit storage on every keystroke.
  useEffect(() => {
    if (!isBrowser() || !ready || clearedRef.current) return

    const timer = window.setTimeout(() => {
      try {
        const values = getValues()
        const hasContent = Object.values(values as Record<string, unknown>).some(
          (v) => typeof v === 'string' && v.trim().length > 0,
        )
        if (!hasContent) return

        const draft: Draft<T> = { savedAt: Date.now(), step, values }
        window.localStorage.setItem(key, JSON.stringify(draft))
      } catch {
        // Quota exceeded or storage blocked. The form still works without a draft.
      }
    }, SAVE_DEBOUNCE_MS)

    return () => window.clearTimeout(timer)
  })

  const clear = useCallback(() => {
    clearedRef.current = true
    try {
      if (isBrowser()) window.localStorage.removeItem(key)
    } catch {
      // Nothing to do; the draft expires on its own.
    }
  }, [key])

  const discard = useCallback(() => {
    clear()
    clearedRef.current = false
    setRestored(null)
  }, [clear])

  return { restored, ready, clear, discard }
}
