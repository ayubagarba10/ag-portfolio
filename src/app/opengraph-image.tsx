import { ImageResponse } from 'next/og'
import { getOwner } from '@/lib/page-data'
import { site } from '@/lib/site'

// The picture shown when a link to the site is shared on LinkedIn, WhatsApp, Slack and so on.
export const alt = `${site.name} — AI Automation Specialist & Full-Stack Developer`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const owner = await getOwner().catch(() => null)
  const photo = owner?.use_image_on_landing !== false ? owner?.profile_image_url : ''

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 80px', background: '#0A0B0A', color: '#F5F7F2',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 640 }}>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, color: '#B8E600', letterSpacing: 2 }}>AVAILABLE FOR WORK</div>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, lineHeight: 1.05, marginTop: 20 }}>{site.name}</div>
          <div style={{ display: 'flex', width: 140, height: 6, background: '#B8E600', margin: '28px 0' }} />
          <div style={{ display: 'flex', fontSize: 38, lineHeight: 1.3, color: '#D6DAD1' }}>AI Automation Specialist & Full-Stack Developer</div>
        </div>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt=""
            width={420}
            height={420}
            style={{ width: 420, height: 420, borderRadius: 210, objectFit: 'cover', objectPosition: '50% 8%', border: '6px solid #B8E600' }}
          />
        ) : null}
      </div>
    ),
    { ...size }
  )
}
