// Wording on the home page that is not edited in the dashboard.
export const landing = {
  // One specific line a hiring manager or client can act on.
  badge: 'Available for freelance automation projects & full-time roles · US (Central time)',

  // What Ayuba does, in one sentence a small-business owner understands. Replaces the dashboard tagline.
  subhead: 'I build AI automations and web apps that take repetitive admin work off small-business teams, from bookkeeping to reporting.',

  focusAreas: ['AI & Automation', 'Full-Stack Development', 'Business Analytics'],

  primaryButton: 'See my work',
  bookButton: 'Book a free 20-min call',   // used when a calendar link is set in lib/site.ts
  contactButton: 'Get in touch',           // used otherwise

  // Results, not adjectives. `projects` is filled in from the number of projects on the site.
  outcomes: [
    { value: '4,500+', label: 'Transactions auto-categorized' },
    { value: '4+ Years', label: 'In operations & finance' },
  ],
  projectsLabel: 'Projects built',

  featuredHeading: 'Featured work',
  featuredIntro: 'Real tools I have designed, built and shipped.',

  // Tools actually used across the projects.
  tools: ['n8n', 'Claude', 'Next.js', 'Supabase', 'Vercel'],

  photoZoom: 1.7,
}
