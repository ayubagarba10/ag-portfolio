import { unstable_cache } from 'next/cache'
import { cookies } from 'next/headers'
import { createServiceClient } from '@/lib/supabase/service'

// What visitors see is remembered for this long, so a page does not wait for the database every time.
// Anyone signed in (the owner) always gets a fresh read, so edits show at once.
const SECONDS = 60

async function remembered<T>(key: string[], load: () => Promise<T>): Promise<T> {
  const signedIn = (await cookies()).getAll().some(c => /^sb-.+-auth-token/.test(c.name))
  return signedIn ? load() : unstable_cache(load, key, { revalidate: SECONDS })()
}

// A failed read throws, so that an empty page is never remembered. "No such row" is not a failure.
function read<T>({ data, error }: { data: T; error: { code?: string; message: string } | null }): T {
  if (error && error.code !== 'PGRST116') throw new Error(error.message)
  return data
}

type Supabase = ReturnType<typeof createServiceClient>

async function mediaFor(supabase: Supabase, type: string, ids: string[]) {
  if (ids.length === 0) return []
  return read(await supabase
    .from('media')
    .select('url, alt_text, media_type, source_type, external_url, associated_entity_id')
    .eq('associated_entity_type', type)
    .in('associated_entity_id', ids)
    .order('sort_order', { ascending: true })) || []
}

export function getOwner() {
  return remembered(['owner'], async () => read(await createServiceClient()
    .from('owner_profiles')
    .select('*')
    .neq('name', '')
    .order('last_updated_at', { ascending: false })
    .limit(1)
    .single()))
}

export async function getSocialLinks(ownerId: string) {
  return remembered(['social-links', ownerId], async () => read(await createServiceClient()
    .from('social_links')
    .select('*')
    .eq('owner_id', ownerId)
    .order('sort_order', { ascending: true })) || [])
}

export async function getProjectCount(ownerId: string) {
  return remembered(['project-count', ownerId], async () => {
    const { count, error } = await createServiceClient()
      .from('projects')
      .select('id', { count: 'exact', head: true })
      .eq('owner_id', ownerId)
    if (error) throw new Error(error.message)
    return count ?? null
  })
}

export async function getProjects(ownerId: string) {
  return remembered(['projects', ownerId], async () => {
    const supabase = createServiceClient()
    const projects = read(await supabase
      .from('projects')
      .select('*')
      .eq('owner_id', ownerId)
      .order('sort_order', { ascending: true })) || []
    // No direct link exists between projects and media (shared table), so media is read separately.
    const media = await mediaFor(supabase, 'project', projects.map(p => p.id))
    return projects.map(p => ({ ...p, media: media.filter(m => m.associated_entity_id === p.id) }))
  })
}

export async function getExperiences(ownerId: string) {
  return remembered(['experiences', ownerId], async () => {
    const supabase = createServiceClient()
    const experiences = read(await supabase
      .from('experiences')
      .select('*')
      .eq('owner_id', ownerId)
      .order('start_date', { ascending: false })) || []
    const media = await mediaFor(supabase, 'experience', experiences.map(e => e.id))
    return {
      experiences: experiences.map(e => ({ ...e, media: media.filter(m => m.associated_entity_id === e.id) })),
      media,
    }
  })
}

export async function getStories(ownerId: string) {
  return remembered(['stories', ownerId], async () => {
    const supabase = createServiceClient()
    const [series, standalone] = await Promise.all([
      supabase.from('story_series').select('*').eq('owner_id', ownerId).order('sort_order', { ascending: true }),
      supabase.from('stories').select('*').eq('owner_id', ownerId).is('series_id', null).order('created_at', { ascending: false }),
    ]).then(([a, b]) => [read(a) || [], read(b) || []])

    const [seriesWithCount, media] = await Promise.all([
      Promise.all(series.map(async s => {
        const { count, error } = await supabase.from('stories').select('id', { count: 'exact', head: true }).eq('series_id', s.id)
        if (error) throw new Error(error.message)
        return { ...s, episode_count: count ?? 0 }
      })),
      mediaFor(supabase, 'story', standalone.map(s => s.id)),
    ])

    return {
      series: seriesWithCount,
      standalone: standalone.map(s => ({ ...s, media: media.filter(m => m.associated_entity_id === s.id) })),
    }
  })
}

// One project, experience or standalone story, with its pictures.
async function entry(table: 'projects' | 'experiences' | 'stories', mediaType: string, slug: string) {
  return remembered(['entry', table, slug], async () => {
    const supabase = createServiceClient()
    let query = supabase.from(table).select('*').eq('slug', slug)
    if (table === 'stories') query = query.is('series_id', null)
    const item = read(await query.single())
    if (!item) return null
    return { item, media: await mediaFor(supabase, mediaType, [item.id]) }
  })
}
export const getProject = (slug: string) => entry('projects', 'project', slug)
export const getExperience = (slug: string) => entry('experiences', 'experience', slug)
export const getStory = (slug: string) => entry('stories', 'story', slug)

export async function getSeries(slug: string) {
  return remembered(['series', slug], async () => {
    const supabase = createServiceClient()
    const series = read(await supabase.from('story_series').select('*').eq('slug', slug).single())
    if (!series) return null
    const [episodes, media] = await Promise.all([
      supabase.from('stories').select('*').eq('series_id', series.id)
        .order('episode_number', { ascending: true, nullsFirst: false }).then(r => read(r) || []),
      mediaFor(supabase, 'series', [series.id]),
    ])
    return { series, episodes, media }
  })
}

export async function getEpisode(seriesSlug: string, episodeSlug: string) {
  return remembered(['episode', seriesSlug, episodeSlug], async () => {
    const supabase = createServiceClient()
    const series = read(await supabase.from('story_series').select('id, title, owner_id').eq('slug', seriesSlug).single())
    if (!series) return null
    const episode = read(await supabase.from('stories').select('*').eq('slug', episodeSlug).eq('series_id', series.id).single())
    if (!episode) return null
    return { series, episode, media: await mediaFor(supabase, 'story', [episode.id]) }
  })
}

// Never remembered: every view of a page is still counted.
export function recordVisit(pageName: string, ownerId: string) {
  createServiceClient().from('page_visits').insert({ page_name: pageName, owner_id: ownerId }).then(() => {})
}
