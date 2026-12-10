export const siteConfig = {
  name: 'Mario Bulic',
  title: 'Mario Bulic - Full-stack Developer, Split',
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
    whatsapp: '+385 95 862 7333',
    booking: 'https://cal.com/mario-bulic-tja75v/30min'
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

/** wa.me link for a phone number written in any human format. */
export const whatsappUrl = (number: string) => `https://wa.me/${number.replace(/[^\d]/g, '')}`

/** Absolute URL for a site-relative path. Structured data and OG tags require absolute URLs. */
export const absoluteUrl = (path = '/') => new URL(path, siteConfig.url).toString()
