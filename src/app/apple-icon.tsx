import { ImageResponse } from 'next/og'

// The icon used when the site is saved to a phone's home screen.
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: '#0A0B0A', fontSize: 96, fontWeight: 900, letterSpacing: -8, color: '#F5F7F2',
        }}
      >
        A<span style={{ color: '#B8E600' }}>G</span>
      </div>
    ),
    { ...size }
  )
}
