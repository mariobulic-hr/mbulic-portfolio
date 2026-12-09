export const siteConfig = {
  name: 'Mario Bulic',
  title: 'Mario Bulic - Software Developer',
  description:
    'Full-stack developer in Split, Croatia. I build fast, well-made web and mobile products with Next.js, React Native, and TypeScript, from first sketch to production.',
  url: process.env.NEXT_PUBLIC_URL || 'https://mariobulic.com',
  locale: 'en_US',
  jobTitle: 'Full-stack Developer',
  company: 'Šogun Enterprises',
  location: {
    city: 'Split',
    country: 'Croatia',
    countryCode: 'HR',
  },
  /**
   * Direct contact options shown above the enquiry form. An empty string hides
   * that option, so fill in the number / booking URL before it goes live.
   */
  contact: {
    email: 'hello@mariobulic.com',
    whatsapp: '', // TODO: international format, e.g. +385911234567
    booking: '', // TODO: Cal.com / Calendly URL
  },
  social: {
    github: 'https://github.com/mariobulic-hr',
    linkedin: 'https://linkedin.com/in/mariobulic',
    linktree: 'https://linktr.ee/mariobulic',
  },
} as const

export const socialProfiles = [
  siteConfig.social.github,
  siteConfig.social.linkedin,
  siteConfig.social.linktree,
]

/** Absolute URL for a site-relative path. Structured data and OG tags require absolute URLs. */
export const absoluteUrl = (path = '/') => new URL(path, siteConfig.url).toString()
