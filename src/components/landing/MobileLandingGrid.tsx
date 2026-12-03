'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Briefcase, Star, User, BookOpen, Link as LinkIcon } from 'lucide-react'

const sections = [
  { id: 'projects',   label: 'Projects',    Icon: Briefcase, href: '/projects',   preview: "Work I've built — apps, systems, and ideas brought to life." },
  { id: 'experience', label: 'Experience',  Icon: Star,      href: '/experience', preview: 'My professional journey and career milestones.'             },
  { id: 'about',      label: 'About',       Icon: User,      href: '/about',      preview: 'Who I am beyond the resume.'                                },
  { id: 'stories',    label: 'Stories',     Icon: BookOpen,  href: '/stories',    preview: 'Personal moments, reflections, and life beyond work.'       },
  { id: 'connect',    label: 'Connect',     Icon: LinkIcon,  href: '/connect',    preview: "Let's talk — I'd love to hear from you."                    },
]

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 16, scale: 0.95 },
  visible: { opacity: 1, y: 0,  scale: 1,    transition: { type: 'spring' as const, stiffness: 280, damping: 22 } },
}

export default function MobileLandingGrid({ visible }: { visible: boolean }) {
  return (
    <motion.div
      className="grid grid-cols-2 gap-4 w-full"
      variants={containerVariants}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
    >
      {sections.map(({ id, label, Icon, href, preview }, index) => {
        const isLast = index === sections.length - 1
        return (
          <motion.div
            key={id}
            variants={itemVariants}
            className={isLast ? 'col-span-2 flex justify-center' : ''}
          >
            <Link href={href} className={isLast ? 'block w-1/2' : 'block'}>
              <div
                className="flex items-center gap-3 active:scale-95 transition-all duration-150 cursor-pointer group"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 16,
                  padding: '12px 16px',
                  minHeight: 44,
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'rgba(184,230,0,0.4)'
                  el.style.background  = 'rgba(184,230,0,0.06)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'rgba(255,255,255,0.08)'
                  el.style.background  = 'rgba(255,255,255,0.05)'
                }}
              >
                <div
                  className="flex items-center justify-center rounded-xl flex-shrink-0"
                  style={{
                    width: 36,
                    height: 36,
                    background: 'rgba(184,230,0,0.08)',
                    border: '1px solid rgba(184,230,0,0.15)',
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: '#B8E600' }} strokeWidth={1.8} />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className="block text-sm font-medium"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {label}
                  </span>
                  <span
                    className="block text-[11px] leading-snug mt-0.5 truncate"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {preview}
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
