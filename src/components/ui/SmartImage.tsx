'use client'

import Image from 'next/image'
import { useState } from 'react'

// Uploaded pictures and Google Drive pictures are sent at the size they are shown. Anything else,
// and anything the resizer cannot handle, is loaded directly from where it lives.
const canResize = (src: string) =>
  /^https:\/\/([a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\/|drive\.google\.com\/thumbnail|lh3\.googleusercontent\.com\/)/.test(src)

interface Props {
  src: string
  alt: string
  sizes: string // how wide the picture is on screen
  className?: string
  eager?: boolean
}

// Fills its parent, which must be positioned and have a size.
export default function SmartImage({ src, alt, sizes, className = '', eager }: Props) {
  const [failed, setFailed] = useState('')
  const loading = eager ? 'eager' : 'lazy'

  if (canResize(src) && failed !== src) {
    return <Image src={src} alt={alt} fill sizes={sizes} loading={loading} className={className} onError={() => setFailed(src)} />
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading={loading} className={`absolute inset-0 w-full h-full ${className}`} />
}
