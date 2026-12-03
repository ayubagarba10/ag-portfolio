'use client'

import Image from 'next/image'

interface CinematicHeroProps {
  profileImageUrl: string
  name: string
  useImageOnLanding?: boolean
  zoom?: number
}

// The round portrait in the middle of the orbit. It fills whatever box it is given.
export default function CinematicHero({ profileImageUrl, name, useImageOnLanding = true, zoom = 1 }: CinematicHeroProps) {
  const showImage = profileImageUrl && useImageOnLanding

  return (
    <div className="portrait-ring relative w-full h-full rounded-full p-[5px]">
      <div className="relative w-full h-full rounded-full overflow-hidden bg-[var(--color-surface)]">
        {showImage ? (
          <Image
            src={profileImageUrl}
            alt={name || 'Profile photo'}
            fill
            sizes="(max-width: 1023px) 100vw, 640px"
            className="object-cover object-top"
            style={{ transform: `scale(${zoom})`, transformOrigin: '50% 4%' }}
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl font-black text-brand/20">
            AG
          </div>
        )}
      </div>
    </div>
  )
}
