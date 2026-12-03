import { getProject, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import ProjectDetail from '@/components/sections/ProjectDetail'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const data = (await getProject(slug))?.item
  if (!data) return { title: 'Project — AG Portfolio' }
  return { title: `${data.title} — AG Portfolio` }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const found = await getProject(slug)
  if (!found) notFound()
  const { item: project, media } = found
  recordVisit(`project:${slug}`, project.owner_id)

  return (
    <PageShell
      title=""
    >
      <ProjectDetail project={project} media={media} />
    </PageShell>
  )
}
