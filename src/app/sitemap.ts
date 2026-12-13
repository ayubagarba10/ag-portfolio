import type { MetadataRoute } from 'next'
import { createServiceClient } from '@/lib/supabase/service'
import { site } from '@/lib/site'

// Always built fresh, so a new project or story is listed as soon as it exists.
export const dynamic = 'force-dynamic'

type Row = { slug: string | null; updated_at?: string | null; created_at?: string | null }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = ['', '/projects', '/experience', '/about', '/stories', '/connect'].map(path => ({
    url: `${site.url}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/projects' ? 0.9 : 0.7,
  }))

  try {
    const db = createServiceClient()
    const [projects, experiences, stories, series] = await Promise.all([
      db.from('projects').select('slug, updated_at'),
      db.from('experiences').select('slug, created_at'),
      db.from('stories').select('slug, updated_at, series_id'),
      db.from('story_series').select('id, slug, updated_at'),
    ])
    const seriesSlug = new Map((series.data || []).map(s => [s.id as string, s.slug as string]))
    const entry = (path: string, row: Row, priority: number) => ({
      url: `${site.url}${path}`,
      lastModified: row.updated_at || row.created_at || undefined,
      changeFrequency: 'monthly' as const,
      priority,
    })

    for (const p of (projects.data || []) as Row[]) if (p.slug) pages.push(entry(`/projects/${p.slug}`, p, 0.8))
    for (const e of (experiences.data || []) as Row[]) if (e.slug) pages.push(entry(`/experience/${e.slug}`, e, 0.6))
    for (const s of (series.data || []) as Row[]) if (s.slug) pages.push(entry(`/stories/${s.slug}`, s, 0.6))
    for (const s of (stories.data || []) as (Row & { series_id: string | null })[]) {
      if (!s.slug) continue
      const parent = s.series_id ? seriesSlug.get(s.series_id) : null
      if (s.series_id && !parent) continue
      pages.push(entry(parent ? `/stories/${parent}/${s.slug}` : `/stories/post/${s.slug}`, s, 0.5))
    }
  } catch {
    // The main pages are still listed if the database cannot be reached.
  }
  return pages
}
