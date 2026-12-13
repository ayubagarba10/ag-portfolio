import { getOwner, getSocialLinks, recordVisit } from '@/lib/page-data'
import PageShell from '@/components/ui/PageShell'
import { CalendarCheck, Mail } from 'lucide-react'
import { site, pageMeta } from '@/lib/site'
import SmartImage from '@/components/ui/SmartImage'
import ContactForm from '@/components/sections/ContactForm'
import ConnectSocialLinks from '@/components/sections/ConnectSocialLinks'
import type { Metadata } from 'next'

export const metadata: Metadata = pageMeta(site.titles.connect, site.descriptions.connect, '/connect')

export default async function ConnectPage() {
  const owner = await getOwner()
  const socialLinks = owner ? await getSocialLinks(owner.id) : []
  if (owner) recordVisit('connect', owner.id)

  const profileImage = owner?.profile_image_url || ''

  return (
    <PageShell
      title="Connect"
      subtitle="Let's work together. Tell me about the process you want automated, or the role you're hiring for. I reply within 24 hours on weekdays."
    >
      <div className={`grid gap-10 ${profileImage ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-2xl'}`}>
        {/* Left — social links + contact form */}
        <div className="space-y-10">
          {/* Direct routes: the fastest ways to reach me */}
          {(site.email || site.calendarUrl) && (
            <div className="flex flex-col sm:flex-row gap-3">
              {site.calendarUrl && (
                <a href={site.calendarUrl} target="_blank" rel="noopener noreferrer" className="btn-primary btn-pill flex items-center justify-center gap-2">
                  <CalendarCheck className="w-4 h-4" /> Book a free 20-min call
                </a>
              )}
              {site.email && (
                <a href={`mailto:${site.email}`} className="btn-secondary btn-pill flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" /> {site.email}
                </a>
              )}
            </div>
          )}

          {/* Social links */}
          {socialLinks && socialLinks.length > 0 ? (
            <ConnectSocialLinks links={socialLinks} />
          ) : (site.email || site.calendarUrl) ? null : (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-3">
                <span className="text-2xl">🔗</span>
              </div>
              <p className="text-white/30 text-sm">Social links coming soon.</p>
            </div>
          )}

          {/* Contact form */}
          {owner?.contact_email_visible !== false && (
            <div>
              <div className="mb-6 pt-6 border-t border-white/[0.06]">
                <h2 className="text-lg font-semibold text-white mb-1">Send a message</h2>
                <p className="text-white/40 text-sm">I read every message. I'll get back to you.</p>
              </div>
              <ContactForm />
            </div>
          )}
        </div>

        {/* Right — profile image (only shown if set) */}
        {profileImage && (
          <div className="lg:sticky lg:top-6 lg:self-start">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/[0.07]">
              <SmartImage
                src={profileImage}
                alt={owner?.name ? `${owner.name} — portrait` : 'Portrait'}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                eager
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              {owner?.name && (
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-semibold text-lg">{owner.name}</p>
                  {owner.headline && <p className="text-white/60 text-sm mt-0.5">{owner.headline}</p>}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </PageShell>
  )
}
