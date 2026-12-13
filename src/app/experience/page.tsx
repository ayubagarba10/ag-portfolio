import { getOwner, getExperiences, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import ExperienceCard from '@/components/sections/ExperienceCard'
import MediaGallery from '@/components/ui/MediaGallery'
import type { Metadata } from 'next'
import { site, pageMeta } from '@/lib/site'

export const metadata: Metadata = pageMeta(site.titles.experience, site.descriptions.experience, '/experience')

export default async function ExperiencePage() {
  const owner = await getOwner()
  const { experiences: experiencesWithMedia, media: allGalleryMedia } = owner
    ? await getExperiences(owner.id)
    : { experiences: [], media: [] }
  if (owner) recordVisit('experience', owner.id)

  return (
    <PageShell
      title="Experience"
      subtitle="From operations and finance to AI automation and software."
    >
      {experiencesWithMedia.length > 0 ? (
        <div className={`grid gap-10 ${allGalleryMedia.length > 0 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'}`}>
          {/* Left — scrollable experience cards */}
          <div className="space-y-4">
            {experiencesWithMedia.map((exp, i) => (
              <ExperienceCard key={exp.id} experience={exp} index={i} />
            ))}
          </div>

          {/* Right — sticky rotating gallery (only if images exist) */}
          {allGalleryMedia.length > 0 && (
            <div className="lg:sticky lg:top-6 lg:self-start">
              <MediaGallery media={allGalleryMedia} speedSeconds={5} label="Experience" />
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <span className="text-2xl">💼</span>
          </div>
          <p className="text-white/30 text-sm">Experience coming soon.</p>
        </div>
      )}
    </PageShell>
  )
}
