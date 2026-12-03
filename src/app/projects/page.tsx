import { getOwner, getProjects, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import ProjectCard from '@/components/sections/ProjectCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects — AG Portfolio',
  description: 'Work I\'ve built — apps, systems, and ideas brought to life.',
}

export default async function ProjectsPage() {
  const owner = await getOwner()
  const projectsWithMedia = owner ? await getProjects(owner.id) : []
  if (owner) recordVisit('projects', owner.id)

  return (
    <PageShell
      title="Projects"
      subtitle="Work I've built — apps, systems, and ideas brought to life."
    >
      {projectsWithMedia.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projectsWithMedia.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <span className="text-2xl">🚀</span>
          </div>
          <p className="text-white/30 text-sm">Projects coming soon.</p>
        </div>
      )}
    </PageShell>
  )
}
