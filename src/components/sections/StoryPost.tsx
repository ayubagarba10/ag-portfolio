'use client'

import { cleanTitle } from '@/lib/site'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { plainText } from '@/lib/plain-text'
import SmartImage from '@/components/ui/SmartImage'

interface Story {
  id: string
  title: string
  content?: string
  slug: string
  created_at: string
  media?: { url: string; alt_text: string; source_type?: string; external_url?: string }[]
}

export default function StoryPost({ story, index }: { story: Story; index: number }) {
  const cover = story.media?.[0]
  const coverUrl = cover?.source_type === 'external_link' && cover?.external_url
    ? cover.external_url
    : cover?.url

  const date = new Date(story.created_at).toLocaleDateString('en-US', { timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <Link href={`/stories/post/${story.slug}`}>
      <motion.article
        className="bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-brand/30 hover:bg-white/[0.05] transition-all duration-300 cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: Math.min(index, 5) * 0.04, duration: 0.25 }}
      >
        {coverUrl && (
          <div className="relative h-52 overflow-hidden">
            <SmartImage src={coverUrl} alt={cover?.alt_text || cleanTitle(story.title)} sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
          </div>
        )}
        <div className="p-6">
          <time className="text-xs text-white/30">{date}</time>
          <h3 className="text-white font-semibold text-lg mt-1 mb-3">{cleanTitle(story.title)}</h3>
          {story.content && (
            <p className="text-white/50 text-sm leading-relaxed line-clamp-4">{plainText(story.content)}</p>
          )}
        </div>
      </motion.article>
    </Link>
  )
}
