import { getExperience, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import ExperienceDetail from '@/components/sections/ExperienceDetail'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { detailTitle, pageMeta } from '@/lib/site'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const data = (await getExperience(slug))?.item
  if (!data) return { title: 'Experience — Ayuba Garba' }
  return pageMeta(detailTitle(`${data.role.trim()} at ${data.company.trim()}`), undefined, `/experience/${slug}`, 'article')
}

export default async function ExperienceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const found = await getExperience(slug)
  if (!found) notFound()
  const { item: experience, media } = found
  recordVisit(`experience:${slug}`, experience.owner_id)

  return (
    <PageShell
      title=""
    >
      <ExperienceDetail experience={experience} media={media} />
    </PageShell>
  )
}
