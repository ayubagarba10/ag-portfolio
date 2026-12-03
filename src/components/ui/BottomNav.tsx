'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Briefcase, Star, User, BookOpen, Link as LinkIcon } from 'lucide-react'

const navItems = [
  { href: '/',           label: 'Home',       Icon: Home      },
  { href: '/projects',   label: 'Projects',   Icon: Briefcase },
  { href: '/experience', label: 'Experience', Icon: Star      },
  { href: '/about',      label: 'About',      Icon: User      },
  { href: '/stories',    label: 'Stories',    Icon: BookOpen  },
  { href: '/connect',    label: 'Connect',    Icon: LinkIcon  },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 h-14 flex md:hidden pb-safe"
      style={{
        background: 'rgba(10,11,10,0.92)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {navItems.map(({ href, label, Icon }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors"
          >
            <Icon
              className="w-5 h-5"
              style={{ color: active ? '#B8E600' : 'rgba(163,168,158,0.8)' }}
              strokeWidth={active ? 2.2 : 1.6}
            />
            <span
              className="text-[10px] tracking-wide"
              style={{ color: active ? '#B8E600' : 'rgba(163,168,158,0.8)' }}
            >
              {label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
