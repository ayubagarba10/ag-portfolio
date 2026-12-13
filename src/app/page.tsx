import type { Metadata } from 'next'
import HomeClient from '@/components/landing/HomeClient'
import { getOwner, getProjects, getProjectCount, recordVisit } from '@/lib/page-data'
import { site, pageMeta } from '@/lib/site'

export const metadata: Metadata = pageMeta(site.titles.home, site.descriptions.home, '/')

// Read on the server so the name, headline and featured work are in the page as it first arrives
// (search engines and link previews see them), not filled in afterwards.
export default async function HomePage() {
  const owner = await getOwner().catch(() => null)
  const [projectCount, projects] = owner
    ? await Promise.all([getProjectCount(owner.id).catch(() => null), getProjects(owner.id).catch(() => [])])
    : [null, []]
  if (owner) recordVisit('landing', owner.id)

  const featured = site.featuredSlugs
    .map(slug => projects.find(p => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p))

  return (
    <HomeClient
      profile={owner ? {
        name: owner.name,
        headline: owner.headline,
        profile_image_url: owner.profile_image_url,
        use_image_on_landing: owner.use_image_on_landing,
        project_count: projectCount,
      } : null}
      featured={featured}
      contact={{ email: site.email, calendarUrl: site.calendarUrl }}
    />
  )
}
