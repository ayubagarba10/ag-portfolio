'use client'

import TopNav from '@/components/ui/TopNav'
import BottomNav from '@/components/ui/BottomNav'
import LightRibbons from '@/components/landing/LightRibbons'

interface PageShellProps {
  children: React.ReactNode
  title: string
  subtitle?: string
  centered?: string // a width such as "max-w-6xl": puts the heading and content in the middle
}

export default function PageShell({ children, title, subtitle, centered }: PageShellProps) {
  const column = centered ? `mx-auto w-full ${centered}` : ''
  return (
    <div className="min-h-screen relative" style={{ background: 'var(--color-bg)' }}>
      {/* Stays put while the page scrolls. Fainter than on the home page, since text sits over it. */}
      <div className="fixed inset-0 pointer-events-none opacity-60">
        <LightRibbons />
      </div>

      <TopNav />

      {/* Page header */}
      <header className="relative z-10 px-6 md:px-12 pt-24 pb-8">
        <div className={`${column} ${centered ? 'text-center' : ''}`}>
          {title && (
            <div
              className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full mb-4"
              style={{
                background: 'rgba(184,230,0,0.08)',
                border: '1px solid rgba(184,230,0,0.2)',
                color: '#B8E600',
              }}
            >
              {title}
            </div>
          )}
          {subtitle && (
            <p className={`text-sm max-w-xl mt-1 ${centered ? 'mx-auto' : ''}`} style={{ color: '#A3A89E' }}>{subtitle}</p>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="page-enter relative z-10 px-6 md:px-12 pb-20 md:pb-24">
        <div className={column}>{children}</div>
      </main>
      <BottomNav />
    </div>
  )
}
