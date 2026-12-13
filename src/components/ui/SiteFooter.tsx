'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export interface FooterLink {
  label: string
  href: string
  external?: boolean
}

// Owner-only screens have no footer.
const HIDDEN_ON = ['/dashboard', '/login', '/onboarding']

export default function SiteFooter({ name, links }: { name: string; links: FooterLink[] }) {
  const pathname = usePathname()
  if (HIDDEN_ON.some(p => pathname.startsWith(p))) return null

  return (
    <footer
      className="relative z-10 mt-auto px-6 md:px-12 pt-8 pb-24 md:pb-8 text-sm"
      style={{ borderTop: '1px solid rgba(184,230,0,0.15)', background: 'var(--color-bg)', color: 'var(--color-text-secondary)' }}
    >
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p>© {new Date().getFullYear()} {name || 'Ayuba Garba'}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ label, href, external }) => (
            <li key={label + href}>
              {external ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-white transition-colors">{label}</a>
              ) : href.startsWith('mailto:') ? (
                <a href={href} className="inline-block py-1 hover:text-white transition-colors">{label}</a>
              ) : (
                <Link href={href} className="inline-block py-1 hover:text-white transition-colors">{label}</Link>
              )}
            </li>
          ))}
          <li>
            <Link href="/login" className="inline-block py-1 text-white/30 hover:text-white/70 transition-colors">Owner login</Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
