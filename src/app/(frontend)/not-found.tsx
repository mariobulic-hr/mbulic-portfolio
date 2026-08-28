import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

const NotFound = () => {
  return (
    <div className="page-container container">
      <h1>That page does not exist</h1>
      <div className="centered-prose">
        <p>
          The link may be out of date, or the address slightly off. Nothing is broken on your end.
        </p>
        <p>
          Try <Link href="/projects">my work</Link>, <Link href="/stories">what I have written</Link>
          , or <Link href="/">start from the homepage</Link>.
        </p>
      </div>
    </div>
  )
}

export default NotFound
