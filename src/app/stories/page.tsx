import { getOwner, getStories, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import StoriesClient from './StoriesClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Stories — AG Portfolio',
  description: 'Personal moments, reflections, and life beyond work.',
}

export default async function StoriesPage() {
  const owner = await getOwner()
  const { series, standalone } = owner ? await getStories(owner.id) : { series: [], standalone: [] }
  if (owner) recordVisit('stories', owner.id)

  return (
    <PageShell
      title="Stories"
      subtitle="Personal moments, reflections, and life beyond work."
      centered="max-w-6xl"
    >
      <StoriesClient series={series} standalone={standalone} />
    </PageShell>
  )
}
