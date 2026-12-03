'use client'

import { useState, useEffect, useCallback } from 'react'
import WelcomeAnimation from '@/components/landing/WelcomeAnimation'
import CinematicHero from '@/components/landing/CinematicHero'
import OrbitNav from '@/components/landing/OrbitNav'
import LightRibbons from '@/components/landing/LightRibbons'
import TopNav from '@/components/ui/TopNav'
import BottomNav from '@/components/ui/BottomNav'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Settings, Rocket, ChevronRight, Mail, Zap, CodeXml, ChartColumn, Trophy, Briefcase, Heart } from 'lucide-react'
import { landing } from '@/lib/landing-content'

interface OwnerProfile {
  name: string
  headline: string
  profile_image_url: string
  use_image_on_landing?: boolean
  project_count: number | null
}

const focusIcons = [Zap, CodeXml, ChartColumn]

export default function HomePage() {
  const [welcomed, setWelcomed] = useState(false)
  const [profile, setProfile] = useState<OwnerProfile | null>(null)

  useEffect(() => {
    fetch('/api/profile')
      .then(r => r.json())
      .then(data => { if (data) setProfile(data) })
      .catch(() => {})

    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page_name: 'landing' }),
    }).catch(() => {})
  }, [])

  const handleWelcomeDone = useCallback(() => setWelcomed(true), [])

  const [firstName, ...otherNames] = (profile?.name || '').split(' ')
  // The headline is written "Role | Tagline" in the dashboard; each part gets its own line.
  const [role = '', ...rest] = (profile?.headline || '').split('|').map(part => part.trim())
  const tagline = rest.join(' | ')
  const [roleStart, ...roleRest] = role.split(' ')

  const stats = [
    ...(profile?.project_count ? [{ icon: Trophy, value: `${profile.project_count}+`, label: landing.projectsLabel }] : []),
    { icon: Briefcase, ...landing.years },
    { icon: Heart, ...landing.passion },
  ]

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[var(--color-bg)]">
      <LightRibbons />

      <WelcomeAnimation onComplete={handleWelcomeDone} />

      <TopNav>
        <Link href="/login" className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white/70 transition-colors group">
          <Settings className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform duration-300" />
          Owner
        </Link>
      </TopNav>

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
            <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[var(--color-text-secondary)]">
              <span className="hidden lg:inline">Explore · Click any icon</span>
              <span className="lg:hidden">Tap any section</span>
            </p>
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
            <Link href="/connect" className="btn-secondary btn-pill">
              <Mail className="w-4 h-4" />
              {landing.secondaryButton}
            </Link>
          </div>
        </div>
      </motion.div>

      <BottomNav />
    </main>
  )
}
