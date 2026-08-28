import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

const COLORS = {
  background: '#121f28',
  surface: '#16232c',
  accent: '#ff715b',
  text: '#ffffff',
  muted: '#83878d',
}

type OgImageProps = {
  /** Small label above the title, e.g. "Story" or "Project". */
  eyebrow?: string
  title: string
  /** Optional line under the title, e.g. a date or role. */
  meta?: string
}

/**
 * Shared Open Graph card. Uses system fonts so no font fetch is needed at build time,
 * which keeps `opengraph-image` routes fast and dependency-free.
 */
export function renderOgImage({ eyebrow, title, meta }: OgImageProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: COLORS.background,
          padding: '72px 80px',
        }}
      >
        {/* Accent rule anchors the card to the site's brand color */}
        <div style={{ display: 'flex', width: 120, height: 8, backgroundColor: COLORS.accent }} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {eyebrow ? (
            <div
              style={{
                display: 'flex',
                fontSize: 26,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: COLORS.accent,
                marginBottom: 24,
              }}
            >
              {eyebrow}
            </div>
          ) : null}

          <div
            style={{
              display: 'flex',
              fontSize: title.length > 60 ? 64 : 78,
              fontWeight: 700,
              lineHeight: 1.1,
              color: COLORS.text,
            }}
          >
            {title}
          </div>

          {meta ? (
            <div style={{ display: 'flex', fontSize: 28, color: COLORS.muted, marginTop: 28 }}>
              {meta}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `1px solid ${COLORS.surface}`,
            paddingTop: 28,
          }}
        >
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 600, color: COLORS.text }}>
            Mario Bulic
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: COLORS.muted }}>mariobulic.com</div>
        </div>
      </div>
    ),
    OG_SIZE,
  )
}
