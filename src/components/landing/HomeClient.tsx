'use client'

import { useState, useCallback } from 'react'
import WelcomeAnimation from '@/components/landing/WelcomeAnimation'
import CinematicHero from '@/components/landing/CinematicHero'
import OrbitNav from '@/components/landing/OrbitNav'
import LightRibbons from '@/components/landing/LightRibbons'
import TopNav from '@/components/ui/TopNav'
import BottomNav from '@/components/ui/BottomNav'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Rocket, ChevronRight, Mail, CalendarCheck, Zap, CodeXml, ChartColumn, Trophy, Briefcase, Workflow } from 'lucide-react'
import ProjectCard from '@/components/sections/ProjectCard'
import { landing } from '@/lib/landing-content'

interface OwnerProfile {
  name: string
  headline: string
  profile_image_url: string
  use_image_on_landing?: boolean
  project_count: number | null
}

type FeaturedProject = React.ComponentProps<typeof ProjectCard>['project']

const focusIcons = [Zap, CodeXml, ChartColumn]

export default function HomeClient({
  profile,
  featured,
  contact,
}: {
  profile: OwnerProfile | null
  featured: FeaturedProject[]
  contact: { email: string; calendarUrl: string }
}) {
  const [welcomed, setWelcomed] = useState(false)

  const handleWelcomeDone = useCallback(() => setWelcomed(true), [])

  const [firstName, ...otherNames] = (profile?.name || '').split(' ')
  // The headline is written "Role | Tagline" in the dashboard; each part gets its own line.
  const [role = '', ...rest] = (profile?.headline || '').split('|').map(part => part.trim())
  const tagline = landing.subhead || rest.join(' | ')
  const [roleStart, ...roleRest] = role.split(' ')

  const stats = [
    ...(profile?.project_count ? [{ icon: Trophy, value: `${profile.project_count}+`, label: landing.projectsLabel }] : []),
    ...landing.outcomes.map((o, i) => ({ icon: i === 0 ? Workflow : Briefcase, ...o })),
  ]

  return (
    <main id="main-content" tabIndex={-1} className="relative min-h-screen overflow-x-hidden bg-[var(--color-bg)] outline-none">
      <LightRibbons />

      <WelcomeAnimation onComplete={handleWelcomeDone} />

      <TopNav />

      <motion.div
        className="relative z-10 min-h-screen flex flex-col justify-center pt-20 pb-24 md:pb-6 px-5 md:px-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: welcomed ? 1 : 0, y: welcomed ? 0 : 20 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="hero-grid w-full max-w-[1280px] mx-auto">
          <div className="hero-intro">
            <span className="hero-badge">
              <span className="w-2.5 h-2.5 rounded-full bg-brand shadow-[0_0_10px_#B8E600]" />
              {landing.badge}
            </span>

            <h1 className="hero-name">
              {firstName} <span className="text-brand">{otherNames.join(' ')}</span>
            </h1>

            {role && (
              <p className="hero-role">
                <span className="text-brand font-bold">{roleStart}</span> {roleRest.join(' ')}
              </p>
            )}
            <span aria-hidden className="hero-rule" />

            {tagline && <p className="hero-tagline">{tagline}</p>}

            <ul className="hero-focus">
              {landing.focusAreas.map((area, i) => {
                const Icon = focusIcons[i % focusIcons.length]
                return (
                  <li key={area}>
                    <Icon className="w-4 h-4 text-brand" strokeWidth={2.4} />
                    {area}
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="hero-orbit">
            <div className="orbit-box">
              <div className="absolute inset-[21%]">
                <CinematicHero
                  profileImageUrl={profile?.profile_image_url || ''}
                  name={profile?.name || ''}
                  useImageOnLanding={profile?.use_image_on_landing !== false}
                  zoom={landing.photoZoom}
                />
              </div>
              <OrbitNav />
            </div>
          </div>

          <ul className="hero-stats">
            {stats.map(({ icon: Icon, value, label }) => (
              <li key={label}>
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-brand flex-shrink-0" />
                <span>
                  <strong>{value}</strong>
                  <small>{label}</small>
                </span>
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <Link href="/projects" className="btn-primary btn-pill">
              <Rocket className="w-4 h-4" />
              {landing.primaryButton}
              <ChevronRight className="w-4 h-4" />
            </Link>
            {contact.calendarUrl ? (
              <a href={contact.calendarUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-pill">
                <CalendarCheck className="w-4 h-4" />
                {landing.bookButton}
              </a>
            ) : (
              <Link href="/connect" className="btn-secondary btn-pill">
                <Mail className="w-4 h-4" />
                {landing.contactButton}
              </Link>
            )}
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="text-center text-sm text-[var(--color-text-secondary)] hover:text-white transition-colors py-1">
                or email {contact.email}
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {featured.length > 0 && (
        <section aria-labelledby="featured-work" className="relative z-10 px-5 md:px-12 pb-24 md:pb-20">
          <div className="max-w-[1280px] mx-auto">
            <h2 id="featured-work" className="text-2xl md:text-3xl font-bold text-white">{landing.featuredHeading}</h2>
            <p className="mt-2 mb-8 text-[var(--color-text-secondary)]">{landing.featuredIntro}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {featured.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <Link href="/projects" className="inline-flex items-center gap-1 text-brand hover:text-brand-soft font-medium">
                All projects <ChevronRight className="w-4 h-4" />
              </Link>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Built with <span className="text-white/80">{landing.tools.join(' · ')}</span>
              </p>
            </div>
          </div>
        </section>
      )}

      <BottomNav />
    </main>
  )
}
