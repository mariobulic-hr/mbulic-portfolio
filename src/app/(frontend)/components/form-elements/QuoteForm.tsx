'use client'

import { useState } from 'react'
import { useForm as useReactForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import styles from './QuoteForm.module.css'
import { CaretLeft, CaretRight, Warning, ArrowCounterClockwise } from '@phosphor-icons/react'
import { useFormDraft } from './useFormDraft'

interface QuoteFormData {
  firstName: string
  lastName: string
  email: string
  company?: string
  projectType: string
  budget?: string
  timeline: string
  description: string
}

const DESCRIPTION_MIN_LENGTH = 50
const DRAFT_KEY = 'mb-quote-form-draft'

const STEPS = [
  {
    title: 'About you',
    prompt: 'First, how do I reach you?',
    fields: ['firstName', 'lastName', 'email'] as const,
  },
  {
    title: 'Your project',
    prompt: 'What are you building?',
    fields: ['projectType', 'description'] as const,
  },
  {
    title: 'Scope',
    prompt: 'When do you need it, and what have you set aside for it?',
    fields: ['timeline'] as const,
  },
  {
    title: 'Review',
    prompt: 'Check it over and send it my way.',
    fields: [] as const,
  },
]

const LAST_STEP = STEPS.length - 1

const PROJECT_TYPES = [
  'Website',
  'Web application',
  'E-commerce',
  'Mobile app',
  'Something else',
]

const BUDGET_RANGES = [
  'Under $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000 - $50,000',
  '$50,000+',
  'Prefer to discuss',
]

/** Relative age of a saved draft, phrased for a short notice. */
const formatDraftAge = (savedAt: number): string => {
  const minutes = Math.floor((Date.now() - savedAt) / 60000)
  if (minutes < 2) return 'a moment ago'
  if (minutes < 60) return `${minutes} minutes ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return hours === 1 ? 'an hour ago' : `${hours} hours ago`
  const days = Math.floor(hours / 24)
  return days === 1 ? 'yesterday' : `${days} days ago`
}

const TIMELINES = [
  'As soon as possible',
  'Within a month',
  'One to three months',
  'Three months or more',
  'Still deciding',
]

const QuoteForm = () => {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
    watch,
    reset,
  } = useReactForm<QuoteFormData>({ mode: 'onBlur' })

  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const { restored, clear: clearDraft, discard: discardDraft } = useFormDraft<QuoteFormData>({
    key: DRAFT_KEY,
    getValues,
    step: currentStep,
  })

  const restoreDraft = () => {
    if (!restored) return
    reset(restored.values)
    setCurrentStep(Math.min(restored.step, LAST_STEP))
    discardDraft()
  }

  // Watched so the character counter and review step stay live. Everything else
  // reads through getValues() to avoid re-rendering on each keystroke.
  const description = watch('description') ?? ''
  const firstName = watch('firstName')

  const step = STEPS[currentStep]

  const goToNextStep = async () => {
    if (currentStep >= LAST_STEP) return
    const fields = STEPS[currentStep].fields
    const isValid = fields.length === 0 || (await trigger([...fields]))
    if (isValid) {
      setCurrentStep((s) => s + 1)
    }
  }

  const goToPreviousStep = () => {
    setSubmitError(null)
    setCurrentStep((s) => Math.max(0, s - 1))
  }

  const onSubmit = async () => {
    setLoading(true)
    setSubmitError(null)

    const values = getValues()

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setSubmitError(
          data.error ?? 'Something went wrong. Please try again, or email hello@mariobulic.com.',
        )
        return
      }

      clearDraft()
      router.push(`/thank-you?name=${encodeURIComponent(values.firstName || '')}`)
    } catch {
      setSubmitError(
        'Could not reach the server. Check your connection, or email hello@mariobulic.com.',
      )
    } finally {
      setLoading(false)
    }
  }

  const reviewRows = () => {
    const v = getValues()
    return [
      { label: 'Name', value: `${v.firstName} ${v.lastName}` },
      { label: 'Email', value: v.email },
      { label: 'Company', value: v.company?.trim() || 'Not provided' },
      { label: 'Project', value: v.projectType },
      { label: 'Timeline', value: v.timeline },
      { label: 'Budget', value: v.budget?.trim() || 'Not specified' },
      { label: 'Details', value: v.description },
    ]
  }

  return (
    <div className={styles.formWrapper}>
      {restored && (
        <div className={styles.draftNotice} role="status">
          <ArrowCounterClockwise size={18} aria-hidden="true" />
          <span className={styles.draftNoticeText}>
            You have an unfinished enquiry from {formatDraftAge(restored.savedAt)}.
          </span>
          <span className={styles.draftNoticeActions}>
            <button type="button" className={styles.draftRestore} onClick={restoreDraft}>
              Restore it
            </button>
            <button type="button" className={styles.draftDismiss} onClick={discardDraft}>
              Start fresh
            </button>
          </span>
        </div>
      )}

      <div className={styles.progress}>
        <p className={styles.progressLabel}>
          Step {currentStep + 1} of {STEPS.length}
          <span className={styles.progressTitle}>{step.title}</span>
        </p>
        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-valuenow={currentStep + 1}
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-label={`Step ${currentStep + 1} of ${STEPS.length}: ${step.title}`}
        >
          {STEPS.map((s, i) => (
            <span
              key={s.title}
              className={`${styles.progressSegment} ${
                i <= currentStep ? styles.progressSegmentFilled : ''
              }`}
            />
          ))}
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.formPrompt}>
          <span className={styles.formPromptMark} aria-hidden="true" />
          {currentStep > 0 && firstName ? `${firstName}, ` : ''}
          {currentStep > 0 && firstName
            ? step.prompt.charAt(0).toLowerCase() + step.prompt.slice(1)
            : step.prompt}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
          {currentStep === 0 && (
            <>
              <div className={styles.nameFields}>
                <div className={styles.formGroup}>
                  <label htmlFor="firstName">First name</label>
                  <input
                    type="text"
                    id="firstName"
                    autoComplete="given-name"
                    {...register('firstName', { required: 'Please enter your first name' })}
                    className={errors.firstName ? styles.errorInput : ''}
                    aria-invalid={errors.firstName ? 'true' : undefined}
                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                  />
                  {errors.firstName && (
                    <span id="firstName-error" className={styles.errorMessage} role="alert">
                      {errors.firstName.message}
                    </span>
                  )}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="lastName">Last name</label>
                  <input
                    type="text"
                    id="lastName"
                    autoComplete="family-name"
                    {...register('lastName', { required: 'Please enter your last name' })}
                    className={errors.lastName ? styles.errorInput : ''}
                    aria-invalid={errors.lastName ? 'true' : undefined}
                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                  />
                  {errors.lastName && (
                    <span id="lastName-error" className={styles.errorMessage} role="alert">
                      {errors.lastName.message}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  autoComplete="email"
                  {...register('email', {
                    required: 'Please enter your email so I can reply',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                      message: 'That does not look like a valid email address',
                    },
                  })}
                  className={errors.email ? styles.errorInput : ''}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'email-error' : 'email-hint'}
                />
                {errors.email ? (
                  <span id="email-error" className={styles.errorMessage} role="alert">
                    {errors.email.message}
                  </span>
                ) : (
                  <span id="email-hint" className={styles.hint}>
                    I use this only to reply to your enquiry.
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="company">
                  Company <span className={styles.optional}>optional</span>
                </label>
                <input
                  type="text"
                  id="company"
                  autoComplete="organization"
                  {...register('company')}
                />
              </div>
            </>
          )}

          {currentStep === 1 && (
            <>
              <div className={styles.formGroup}>
                <label htmlFor="projectType">Project type</label>
                <select
                  id="projectType"
                  {...register('projectType', { required: 'Please pick the closest match' })}
                  className={errors.projectType ? styles.errorInput : ''}
                  aria-invalid={errors.projectType ? 'true' : undefined}
                  aria-describedby={errors.projectType ? 'projectType-error' : undefined}
                >
                  <option value="">Choose one</option>
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <span id="projectType-error" className={styles.errorMessage} role="alert">
                    {errors.projectType.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="description">What are you trying to build?</label>
                <textarea
                  id="description"
                  rows={6}
                  placeholder="What the product does, who it is for, and anything already decided."
                  {...register('description', {
                    required: 'A few sentences is plenty',
                    minLength: {
                      value: DESCRIPTION_MIN_LENGTH,
                      message: `A little more detail would help. At least ${DESCRIPTION_MIN_LENGTH} characters.`,
                    },
                  })}
                  className={errors.description ? styles.errorInput : ''}
                  aria-invalid={errors.description ? 'true' : undefined}
                  aria-describedby={
                    errors.description ? 'description-error' : 'description-counter'
                  }
                />
                <div className={styles.counterRow}>
                  {errors.description ? (
                    <span id="description-error" className={styles.errorMessage} role="alert">
                      {errors.description.message}
                    </span>
                  ) : (
                    <span className={styles.hint}>Rough notes are fine. I will ask follow-ups.</span>
                  )}
                  <span
                    id="description-counter"
                    className={
                      description.length >= DESCRIPTION_MIN_LENGTH
                        ? styles.counterDone
                        : styles.counter
                    }
                  >
                    {Math.min(description.length, DESCRIPTION_MIN_LENGTH)}/{DESCRIPTION_MIN_LENGTH}
                  </span>
                </div>
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <div className={styles.formGroup}>
                <label htmlFor="timeline">Timeline</label>
                <select
                  id="timeline"
                  {...register('timeline', { required: 'Roughly when would you like to start?' })}
                  className={errors.timeline ? styles.errorInput : ''}
                  aria-invalid={errors.timeline ? 'true' : undefined}
                  aria-describedby={errors.timeline ? 'timeline-error' : undefined}
                >
                  <option value="">Choose one</option>
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.timeline && (
                  <span id="timeline-error" className={styles.errorMessage} role="alert">
                    {errors.timeline.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="budget">
                  Budget <span className={styles.optional}>optional</span>
                </label>
                <select id="budget" {...register('budget')} aria-describedby="budget-hint">
                  <option value="">Choose one</option>
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <span id="budget-hint" className={styles.hint}>
                  A range helps me suggest the right scope. Skip it if you would rather talk first.
                </span>
              </div>
            </>
          )}

          {currentStep === LAST_STEP && (
            <>
              <dl className={styles.reviewDetails}>
                {reviewRows().map(({ label, value }) => (
                  <div key={label} className={styles.reviewDetailsGroup}>
                    <dt className={styles.reviewDetailsLabel}>{label}</dt>
                    <dd className={styles.reviewDetailsValue}>{value}</dd>
                  </div>
                ))}
              </dl>

              {submitError && (
                <div className={styles.submitError} role="alert">
                  <Warning size={20} aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <button type="submit" className={styles.submitButton} disabled={loading}>
                {loading ? 'Sending...' : 'Send enquiry'}
              </button>
              <p className={styles.reassurance}>I reply to every enquiry, usually within two days.</p>
            </>
          )}
        </form>
      </div>

      <div className={styles.buttonContainer}>
        <button
          type="button"
          className={styles.backButton}
          disabled={currentStep === 0}
          onClick={goToPreviousStep}
        >
          <CaretLeft size={16} aria-hidden="true" /> Back
        </button>
        {currentStep < LAST_STEP && (
          <button type="button" className={styles.nextButton} onClick={goToNextStep}>
            Continue
            <CaretRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}

export default QuoteForm
