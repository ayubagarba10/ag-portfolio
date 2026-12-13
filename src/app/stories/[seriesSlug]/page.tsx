import { getSeries, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import StoryEpisodeCard from '@/components/sections/StoryEpisodeCard'
import MediaGallery from '@/components/ui/MediaGallery'
import MarkdownRenderer from '@/components/ui/MarkdownRenderer'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { detailTitle, cleanTitle, pageMeta } from '@/lib/site'

export async function generateMetadata({ params }: { params: Promise<{ seriesSlug: string }> }): Promise<Metadata> {
  const { seriesSlug } = await params
  const data = (await getSeries(seriesSlug))?.series
  if (!data) return { title: 'Writing — Ayuba Garba' }
  return pageMeta(detailTitle(cleanTitle(data.title)), undefined, `/stories/${seriesSlug}`, 'article')
}

export default async function SeriesPage({ params }: { params: Promise<{ seriesSlug: string }> }) {
  const { seriesSlug } = await params
  const found = await getSeries(seriesSlug)
  if (!found) notFound()
  const { series, episodes, media: seriesMedia } = found
  recordVisit(`story-series:${seriesSlug}`, series.owner_id)

  const hasGallery = seriesMedia && seriesMedia.length > 0
  const hasDescription = series.description && series.description.trim()

  return (
    <PageShell
      title={series.title}
      subtitle={hasDescription ? '' : (series.preview_text || '')}
      centered="max-w-6xl"
    >
      <div>
        {/* Two-column layout: left = content+episodes, right = gallery */}
        <div className={`grid gap-10 ${hasGallery ? 'grid-cols-1 lg:grid-cols-[3fr_2fr]' : 'grid-cols-1 max-w-3xl mx-auto'}`}>

          {/* Left column */}
          <div className="space-y-6">
            <Link
              href="/stories"
              className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Writing
            </Link>

            {/* Series description rendered as Markdown */}
            {hasDescription && (
              <div className="pb-2">
                <MarkdownRenderer content={series.description} />
              </div>
            )}

            {/* Episode list */}
            {episodes && episodes.length > 0 ? (
              <div className="space-y-3">
                {episodes.map((ep, i) => (
                  <StoryEpisodeCard key={ep.id} episode={ep} seriesSlug={seriesSlug} index={i} />
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-white/30 text-sm">No episodes yet.</p>
              </div>
            )}
          </div>

          {/* Right column — gallery (only if series has media) */}
          {hasGallery && (
            <div className="lg:sticky lg:top-24 lg:self-start">
              <MediaGallery media={seriesMedia} speedSeconds={5} label={series.title} />
            </div>
          )}
        </div>
      </div>
    </PageShell>
  )
}
