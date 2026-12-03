import { getOwner, getStory, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import StoryDetail from '@/components/sections/StoryDetail'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const data = (await getStory(slug))?.item
  if (!data) return { title: 'Stories — AG Portfolio' }
  return { title: `${data.title} — AG Portfolio` }
}

export default async function StoryPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [owner, found] = await Promise.all([getOwner(), getStory(slug)])
  if (!found) notFound()
  const { item: story, media } = found
  if (owner) recordVisit(`story:${slug}`, owner.id)

  return (
    <PageShell
      title=""
    >
      <StoryDetail story={story} media={media} />
    </PageShell>
  )
}
