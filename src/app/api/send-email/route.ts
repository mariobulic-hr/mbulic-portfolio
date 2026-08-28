import { Resend } from 'resend'

/**
 * The client posts the enquiry fields, not a rendered email body. The template is
 * built here so user input can never inject markup into the message.
 */
interface QuoteRequest {
  firstName: string
  lastName: string
  email: string
  company?: string
  projectType: string
  budget?: string
  timeline: string
  description: string
}

const RATE_LIMIT_WINDOW = 60 * 1000
const MAX_REQUESTS = 5
const requestLog = new Map<string, number[]>()

const MAX_LENGTHS: Record<keyof QuoteRequest, number> = {
  firstName: 100,
  lastName: 100,
  email: 254,
  company: 200,
  projectType: 100,
  budget: 100,
  timeline: 100,
  description: 5000,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = requestLog.get(ip) || []
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW)
  requestLog.set(ip, recent)

  if (recent.length >= MAX_REQUESTS) {
    return true
  }

  recent.push(now)
  requestLog.set(ip, recent)
  return false
}

/** Escapes user input so it cannot inject markup into the email body. */
const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })

const buildEmail = (data: QuoteRequest) => {
  const rows: [string, string][] = [
    ['Name', `${data.firstName} ${data.lastName}`],
    ['Email', data.email],
    ['Company', data.company?.trim() || 'Not provided'],
    ['Project type', data.projectType],
    ['Budget', data.budget?.trim() || 'Not specified'],
    ['Timeline', data.timeline],
  ]

  const html = `
    <h2>New enquiry from ${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="font-weight:600">${label}</td><td>${escapeHtml(value)}</td></tr>`,
        )
        .join('')}
    </table>
    <h3>Project description</h3>
    <p style="white-space:pre-wrap">${escapeHtml(data.description)}</p>
  `

  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Project description:',
    data.description,
  ].join('\n')

  return { html, text }
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown'

  if (isRateLimited(ip)) {
    return json({ error: 'Too many requests. Please wait a minute and try again.' }, 429)
  }

  let data: QuoteRequest

  try {
    data = await req.json()
  } catch {
    return json({ error: 'Invalid request body.' }, 400)
  }

  const required: (keyof QuoteRequest)[] = [
    'firstName',
    'lastName',
    'email',
    'projectType',
    'timeline',
    'description',
  ]

  for (const field of required) {
    const value = data?.[field]
    if (typeof value !== 'string' || !value.trim()) {
      return json({ error: `Missing required field: ${field}` }, 400)
    }
  }

  for (const [field, max] of Object.entries(MAX_LENGTHS)) {
    const value = data[field as keyof QuoteRequest]
    if (typeof value === 'string' && value.length > max) {
      return json({ error: `${field} is too long.` }, 400)
    }
  }

  if (!EMAIL_PATTERN.test(data.email)) {
    return json({ error: 'Please enter a valid email address.' }, 400)
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set')
    return json({ error: 'Email is not configured. Please email hello@mariobulic.com directly.' }, 500)
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { html, text } = buildEmail(data)

    const { error } = await resend.emails.send({
      from: 'hello@mariobulic.com',
      to: ['hello@mariobulic.com'],
      replyTo: data.email,
      subject: `New enquiry: ${data.projectType} from ${data.firstName} ${data.lastName}`,
      html,
      text,
    })

    if (error) {
      console.error('Resend error:', error)
      return json({ error: 'Could not send your message. Please try again.' }, 502)
    }

    return json({ message: 'Email sent successfully' }, 200)
  } catch (error) {
    console.error(error)
    return json({ error: 'Could not send your message. Please try again.' }, 500)
  }
}
