'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const navLinks = [
  { href: '/',           label: 'Home'       },
  { href: '/projects',   label: 'Projects'   },
  { href: '/experience', label: 'Experience' },
  { href: '/about',      label: 'About'      },
  { href: '/stories',    label: 'Stories'    },
  { href: '/connect',    label: 'Connect'    },
]

let knownName = ''

// children sit at the far right, to the left of the signed-in badge (see AuthIndicator).
export default function TopNav({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname()
  const [name, setName] = useState(knownName)

  useEffect(() => {
    fetch('/api/profile')
      .then(r => r.json())
      .then(data => { if (data?.name) { knownName = data.name; setName(data.name) } })
      .catch(() => {})
  }, [])

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 h-16 flex items-center gap-4 px-5 md:px-12 border-b border-brand/15"
      style={{ background: 'rgba(10,11,10,0.8)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
    >
      <Link href="/" className="flex items-center gap-3 flex-shrink-0 hover:opacity-80 transition-opacity">
        <span className="text-2xl font-black tracking-tighter text-white" aria-hidden>
          A<span className="text-brand">G</span>
        </span>
        <span className="text-base font-bold text-white md:hidden lg:inline">{name}</span>
      </Link>

      <div className="hidden md:flex flex-1 justify-center gap-0.5 lg:gap-3">
        {navLinks.map(({ href, label }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`relative rounded-full border px-2.5 lg:px-4 py-1.5 text-sm font-medium transition-colors ${
                active ? 'border-brand/30 bg-brand/10 text-white' : 'border-transparent text-[var(--color-text-secondary)] hover:text-white'
              }`}
            >
              {label}
              {active && <span className="absolute -bottom-[15px] left-1/4 right-1/4 h-0.5 bg-brand shadow-[0_0_10px_#B8E600]" />}
            </Link>
          )
        })}
      </div>

      {/* Fixed width keeps the links clear of the two things that live in this corner. */}
      <div className="ml-auto md:ml-0 flex justify-end flex-shrink-0 w-28 pr-12">{children}</div>
    </nav>
  )
}
