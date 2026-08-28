'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="page-container container">
      <h1>Something broke on my side</h1>
      <div className="centered-prose">
        <p>
          This one is on me, not on you. Reloading usually clears it. If it keeps happening, I would
          genuinely like to know at <a href="mailto:hello@mariobulic.com">hello@mariobulic.com</a>.
        </p>
        <button onClick={() => reset()}>Try again</button>
      </div>
    </div>
  )
}
