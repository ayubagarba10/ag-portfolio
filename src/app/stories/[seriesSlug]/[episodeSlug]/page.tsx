import { getEpisode, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import EpisodeDetail from '@/components/sections/EpisodeDetail'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { detailTitle, cleanTitle, pageMeta } from '@/lib/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ seriesSlug: string; episodeSlug: string }>
}): Promise<Metadata> {
  const { episodeSlug } = await params
  const data = (await getEpisode((await params).seriesSlug, episodeSlug))?.episode
  if (!data) return { title: 'Writing — Ayuba Garba' }
  return pageMeta(detailTitle(cleanTitle(data.title)), undefined, `/stories/${(await params).seriesSlug}/${episodeSlug}`, 'article')
}

export default async function EpisodePage({
  params,
}: {
  params: Promise<{ seriesSlug: string; episodeSlug: string }>
}) {
  const { seriesSlug, episodeSlug } = await params
  const found = await getEpisode(seriesSlug, episodeSlug)
  if (!found) notFound()
  const { series, episode, media } = found
  recordVisit(`story:${seriesSlug}:${episodeSlug}`, series.owner_id)

  return (
    <PageShell
      title=""
    >
      <EpisodeDetail
        episode={episode}
        series={{ title: series.title, slug: seriesSlug }}
        media={media}
      />
    </PageShell>
  )
}
