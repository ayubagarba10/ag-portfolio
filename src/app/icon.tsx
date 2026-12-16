import { ImageResponse } from 'next/og'

// The small icon in the browser tab: the "AG" from the site's logo, lime on black.
export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: '#0A0B0A', borderRadius: 14, fontSize: 34, fontWeight: 900, letterSpacing: -3, color: '#F5F7F2',
        }}
      >
        A<span style={{ color: '#B8E600' }}>G</span>
      </div>
    ),
    { ...size }
  )
}
