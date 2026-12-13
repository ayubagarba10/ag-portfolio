// Site-wide facts and wording that do not come from the dashboard.
// Fill in the four contact items below. Anything left empty is simply not shown on the site.
export const site = {
  url: 'https://ayubagarba.com',
  name: 'Ayuba Garba',

  // Contact routes shown in the footer, on Connect and on the home page.
  email: '',        // e.g. 'hello@ayubagarba.com'
  calendarUrl: '',  // e.g. a Calendly or Cal.com link for a 20-minute call
  githubUrl: '',    // e.g. 'https://github.com/your-name'
  resumeUrl: '',    // e.g. '/ayuba-garba-resume.pdf' (put the PDF in the public folder)

  // The three projects shown under the home page hero, by their web address ending (slug).
  featuredSlugs: ['operation-manager', 'waypoint', 'boldfolio'],

  // Page titles and descriptions as search engines and link previews show them.
  titles: {
    home: 'Ayuba Garba — AI Automation Specialist & Full-Stack Developer',
    projects: 'Projects — Ayuba Garba | AI Automation & Full-Stack',
    experience: 'Experience — Ayuba Garba',
    about: 'About Ayuba Garba — AI Automation Specialist',
    writing: 'Writing — Ayuba Garba',
    connect: 'Contact Ayuba Garba — Hire for AI Automation',
  },
  descriptions: {
    home: 'Ayuba Garba builds AI automations and full-stack apps that save small businesses hours every week. See projects, results, and get in touch.',
    projects: 'AI products and automations Ayuba Garba has designed, built and shipped: bookkeeping automation, learning apps and career tools for small businesses.',
    experience: 'Operations, finance and customer service experience, now applied to building AI automation and full-stack software for small businesses.',
    about: 'Ayuba Garba is an AI automation specialist and full-stack developer who moved from operations and finance into building tools that remove busywork.',
    writing: 'Notes on building with AI, learning, and life, by Ayuba Garba.',
    connect: 'Have a repetitive process eating your team’s time, or a role in AI automation or full-stack development? Contact Ayuba Garba.',
  },
}

// The tab label and page heading for the stories section (its web address stays /stories).
export const writingLabel = 'Writing'

import type { Metadata } from 'next'

// Title, description, canonical address and link-preview text for a page, kept in step with each other.
export function pageMeta(title: string, description: string | undefined, path: string, type: 'website' | 'article' = 'website'): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type, title, description, url: path },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export const detailTitle = (title: string) => `${title} — ${site.name}`

// Titles typed with stray markdown stars ("*Day 4: ...*") show without them.
export const cleanTitle = (title: string) => title.replace(/\*+/g, '').replace(/\s+/g, ' ').trim()
