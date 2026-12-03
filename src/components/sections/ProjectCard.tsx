'use client'

import { motion } from 'framer-motion'
import { Image as ImageIcon, ArrowRight } from 'lucide-react'
import SmartImage from '@/components/ui/SmartImage'
import Link from 'next/link'
import { plainText } from '@/lib/plain-text'

interface Project {
  id: string
  title: string
  description: string
  preview_text?: string
  external_link?: string
  slug: string
  media?: { url: string; alt_text: string; source_type?: string; external_url?: string }[]
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const coverImage = project.media?.[0]
  const coverUrl = coverImage?.source_type === 'external_link' && coverImage?.external_url
    ? coverImage.external_url
    : coverImage?.url
  const displayText = plainText(project.preview_text || project.description)

  return (
    <Link href={`/projects/${project.slug}`}>
      <motion.div
        className="group rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
        style={{
          background: 'var(--color-surface)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = 'rgba(184,230,0,0.2)'
          el.style.background = '#141614'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = 'rgba(255,255,255,0.08)'
          el.style.background = 'var(--color-surface)'
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: Math.min(index, 5) * 0.04, duration: 0.25 }}
      >
        {/* Cover image */}
        <div className="relative h-44 overflow-hidden" style={{ background: '#1F221F' }}>
          {coverUrl ? (
            <SmartImage
              src={coverUrl}
              alt={coverImage?.alt_text || project.title}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageIcon className="w-8 h-8" style={{ color: 'rgba(255,255,255,0.1)' }} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0A]/80 to-transparent" />
        </div>

        <div className="p-5">
          <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--color-text-primary)' }}>
            {project.title}
          </h3>
          {displayText && (
            <p className="text-sm leading-relaxed line-clamp-3" style={{ color: '#A3A89E' }}>
              {displayText}
            </p>
          )}
          <p
            className="mt-3 text-xs font-medium flex items-center gap-1 transition-colors"
            style={{ color: '#B8E600' }}
          >
            View project <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>
      </motion.div>
    </Link>
  )
}
