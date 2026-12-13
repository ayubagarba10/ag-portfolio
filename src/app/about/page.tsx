import { getOwner, getSocialLinks, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import SmartImage from '@/components/ui/SmartImage'
import MarkdownRenderer from '@/components/ui/MarkdownRenderer'
import type { Metadata } from 'next'
import { site, pageMeta } from '@/lib/site'

export const metadata: Metadata = pageMeta(site.titles.about, site.descriptions.about, '/about')

export default async function AboutPage() {
  const owner = await getOwner()
  const socialLinks = owner ? await getSocialLinks(owner.id) : []
  if (owner) recordVisit('about', owner.id)

  return (
    <PageShell
      title="About me"
      subtitle="From operations to AI automation."
    >
      <div className={`grid gap-10 lg:gap-16 items-start ${owner?.profile_image_url ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]' : ''}`}>
        {/* Photo: first on a phone, on the right on a wide screen. The picture is square with the
            person in the middle, so a frame no wider than it is tall always shows them head to foot. */}
        {owner?.profile_image_url && (
          <div className="relative w-full max-w-md mx-auto lg:max-w-none lg:order-2 lg:sticky lg:top-24">
            <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-brand/25 blur-3xl opacity-60" />
            <div className="relative aspect-[4/5] lg:aspect-auto lg:h-[clamp(30rem,calc(100vh_-_13rem),54rem)] rounded-3xl overflow-hidden border border-brand/30 shadow-[0_0_50px_rgba(184,230,0,0.18)]">
              <SmartImage
                src={owner.profile_image_url}
                alt={owner.name || 'Profile'}
                sizes="(max-width: 1023px) 100vw, 860px"
                className="object-cover object-top"
                eager
              />
              <div aria-hidden className="absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_rgba(10,11,10,0.45)]" />
            </div>
          </div>
        )}

        {/* Name and story */}
        <div className="lg:self-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl leading-tight text-white mb-3">{owner?.name || ''}</h2>
          {owner?.headline && (
            <p className="text-lg md:text-2xl leading-snug mb-8" style={{ color: '#B8E600' }}>{owner.headline}</p>
          )}
          {owner?.bio ? (
            <MarkdownRenderer content={owner.bio} className="[&_p]:text-lg md:[&_p]:text-xl" />
          ) : (
            <p className="text-white/20 text-sm italic">Bio coming soon.</p>
          )}

          {owner?.personal_story && (
            <div className="mt-6 pt-6 border-t border-white/[0.06]">
              <MarkdownRenderer content={owner.personal_story} className="md:[&_p]:text-lg" />
            </div>
          )}

          {/* Social links */}
          {socialLinks && socialLinks.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={/^https?:\/\//i.test(link.url) ? link.url : 'https://' + link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-white/[0.05] border border-white/15 text-sm text-white/70 hover:text-white hover:border-brand/50 transition-all"
                >
                  {link.platform_name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageShell>
  )
}
