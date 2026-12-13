import { getOwner, getStories, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import StoriesClient from './StoriesClient'
import type { Metadata } from 'next'
import { site, pageMeta } from '@/lib/site'

export const metadata: Metadata = pageMeta(site.titles.writing, site.descriptions.writing, '/stories')

export default async function StoriesPage() {
  const owner = await getOwner()
  const { series, standalone } = owner ? await getStories(owner.id) : { series: [], standalone: [] }
  if (owner) recordVisit('stories', owner.id)

  return (
    <PageShell
      title="Writing"
      subtitle="Notes on building with AI, learning, and life."
      centered="max-w-6xl"
    >
      <StoriesClient series={series} standalone={standalone} />
    </PageShell>
  )
}
