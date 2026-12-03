// The flowing light behind every page. Decoration only, drawn in the page itself.
// Each part is its own layer so it can drift without being redrawn (see .ribbon-layer in globals.css).
function Layer({ drift, children }: { drift: string; children: React.ReactNode }) {
  return (
    <svg className={`ribbon-layer ${drift}`} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  )
}

export default function LightRibbons() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="ribbon-lime" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#B8E600" stopOpacity="0" />
            <stop offset="0.5" stopColor="#B8E600" stopOpacity="0.55" />
            <stop offset="1" stopColor="#B8E600" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="ribbon-grey" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbon-left" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#B8E600" stopOpacity="0.75" />
            <stop offset="0.55" stopColor="#B8E600" stopOpacity="0.28" />
            <stop offset="1" stopColor="#B8E600" stopOpacity="0" />
          </linearGradient>
          <filter id="ribbon-soft" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
      </svg>

      {/* Top left, to balance the light on the right. Kept fainter so the name stays in front. */}
      <Layer drift="ribbon-drift-a">
        <path d="M-60 215 C 90 150, 240 235, 540 90 L 560 105 C 320 270, 150 300, -60 400 Z" fill="url(#ribbon-left)" filter="url(#ribbon-soft)" opacity="0.38" />
        <path d="M-60 270 C -50 258, -35 248, -20 240 C 90 165, 250 225, 420 152 S 600 70, 690 -10" fill="none" stroke="url(#ribbon-left)" strokeWidth="1.5" />
        <path d="M-60 322 C -50 310, -35 298, -20 290 C 100 215, 230 255, 400 185" fill="none" stroke="url(#ribbon-left)" strokeWidth="1" opacity="0.45" />
      </Layer>

      {/* Wide soft bands on the right, with their fine bright edge */}
      <Layer drift="ribbon-drift-b">
        <g filter="url(#ribbon-soft)" opacity="0.5">
          <path d="M520 420 C 780 520, 900 800, 1180 760 S 1400 520, 1500 470 L 1500 560 C 1360 640, 1320 850, 1090 850 S 760 610, 520 420 Z" fill="url(#ribbon-lime)" />
          <path d="M640 180 C 880 300, 1020 560, 1500 300 L 1500 380 C 1100 640, 860 420, 640 180 Z" fill="url(#ribbon-grey)" />
        </g>
        <path d="M560 440 C 800 540, 920 810, 1170 762 S 1390 520, 1500 468" fill="none" stroke="url(#ribbon-lime)" strokeWidth="1.5" />
      </Layer>

      {/* Wave along the bottom. Drawn past both sides so the drift never shows an end. */}
      <Layer drift="ribbon-drift-c">
        <path d="M-70 875 C -45 868, -20 857, 0 850 C 220 780, 420 920, 700 888 S 1180 760, 1440 790 C 1470 794, 1495 800, 1510 804 L 1510 980 L -70 980 Z" fill="url(#ribbon-grey)" />
        <path d="M-70 875 C -45 868, -20 857, 0 850 C 220 780, 420 920, 700 888 S 1180 760, 1440 790 C 1470 794, 1495 800, 1510 804" fill="none" stroke="url(#ribbon-lime)" strokeWidth="1.5" />
      </Layer>
    </div>
  )
}
