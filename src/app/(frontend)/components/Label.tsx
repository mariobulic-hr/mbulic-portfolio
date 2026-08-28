import styles from './Label.module.css'

/**
 * Accepts either a bare domain ("example.com") or a full URL and always yields a
 * valid absolute href. Prepending a scheme unconditionally would double it up on
 * values that already carry one.
 */
const toAbsoluteUrl = (value: string): string =>
  /^https?:\/\//i.test(value) ? value : `https://${value.replace(/^\/+/, '')}`

/** Strips the scheme and any trailing slash so the visible link stays readable. */
const toDisplayUrl = (value: string): string =>
  value.replace(/^https?:\/\//i, '').replace(/\/$/, '')

type LabelProps = {
  label: string
  text: string
  /** Renders the value as an external link. */
  href?: string
}

const Label = ({ label, text, href }: LabelProps) => {
  return (
    <div className={styles.labelWrapper}>
      <div className={styles.label}>{label}</div>
      {href ? (
        <a
          className={styles.link}
          href={toAbsoluteUrl(href)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {toDisplayUrl(text)}
        </a>
      ) : (
        <div className={styles.text}>{text}</div>
      )}
    </div>
  )
}

export default Label
