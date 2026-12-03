'use client'

import { useAnimationFrame } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Briefcase, Star, User, BookOpen, Link as LinkIcon } from 'lucide-react'

// angle 0 is the top, going clockwise.
const sections = [
  { id: 'experience', label: 'Experience', icon: Star,      href: '/experience', angle: 0,   preview: 'My professional journey and career milestones.' },
  { id: 'about',      label: 'About',      icon: User,      href: '/about',      angle: 72,  preview: 'Who I am beyond the resume.' },
  { id: 'stories',    label: 'Stories',    icon: BookOpen,  href: '/stories',    angle: 144, preview: 'Personal moments, reflections, and life beyond work.' },
  { id: 'connect',    label: 'Connect',    icon: LinkIcon,  href: '/connect',    angle: 216, preview: "Let's talk — I'd love to hear from you." },
  { id: 'projects',   label: 'Projects',   icon: Briefcase, href: '/projects',   angle: 288, preview: "Work I've built — apps, systems, and ideas brought to life." },
]

const RADIUS = 41            // % of the square the orbit sits in
const SPEED = 12             // degrees a second
const NEAR = 60              // px from a button's edge at which the mouse already stops the ring
const TOUCH_PAUSE = 2500     // ms the ring stays still after a finger touches it
const DOTS = [36, 108, 180, 252, 324]

function place(angle: number) {
  const rad = (angle * Math.PI) / 180
  return { left: `${50 + RADIUS * Math.sin(rad)}%`, top: `${50 - RADIUS * Math.cos(rad)}%` }
}

// Buttons are placed on the ring directly (never rotated), so they stay upright and on the line.
export default function OrbitNav() {
  const boxRef = useRef<HTMLDivElement>(null)
  const tileRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([])
  const turn = useRef(0)
  const speed = useRef(0)
  const mouse = useRef<{ x: number; y: number } | null>(null)
  const touchedAt = useRef(-Infinity)
  const focused = useRef(false)
  const [hovered, setHovered] = useState<{ id: string; below: boolean } | null>(null)

  // Turns on computers and phones. It deliberately keeps turning when a device has animation
  // effects switched off (as the owner's computer does); it holds still whenever someone reaches for it.
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') mouse.current = { x: e.clientX, y: e.clientY }
    }
    const gone = () => { mouse.current = null }
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('mouseleave', gone)

    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', gone)
    }
  }, [])

  // Is the mouse on, or close to, any one of the buttons?
  const mouseNearAButton = () => {
    const m = mouse.current
    if (!m) return false
    return tileRefs.current.some(el => {
      if (!el) return false
      const r = el.getBoundingClientRect()
      const dx = Math.max(r.left - m.x, 0, m.x - r.right)
      const dy = Math.max(r.top - m.y, 0, m.y - r.bottom)
      return Math.hypot(dx, dy) < NEAR
    })
  }

  useAnimationFrame((_, delta) => {
    const seconds = Math.min(delta, 100) / 1000
    const stop = focused.current || performance.now() - touchedAt.current < TOUCH_PAUSE || mouseNearAButton()
    // Stops quickly so the button under the mouse can be clicked; starts again gently.
    speed.current = stop
      ? Math.max(0, speed.current - seconds * (SPEED / 0.25))
      : Math.min(SPEED, speed.current + seconds * (SPEED / 1.2))
    if (!speed.current) return
    turn.current += speed.current * seconds
    sections.forEach((s, i) => {
      const el = tileRefs.current[i]
      if (el) Object.assign(el.style, place(s.angle + turn.current))
    })
    DOTS.forEach((a, i) => {
      const el = dotRefs.current[i]
      if (el) Object.assign(el.style, place(a + turn.current))
    })
  })

  const show = (id: string, el: HTMLElement) => {
    const box = boxRef.current?.getBoundingClientRect()
    const tile = el.getBoundingClientRect()
    setHovered({ id, below: !!box && tile.top + tile.height / 2 < box.top + box.height / 2 })
  }

  return (
    <div ref={boxRef} className="absolute inset-0 pointer-events-none">
      <svg aria-hidden className="absolute inset-0 w-full h-full">
        <circle cx="50%" cy="50%" r={`${RADIUS}%`} fill="none" stroke="rgba(184,230,0,0.3)" strokeWidth="1" />
      </svg>

      {DOTS.map((a, i) => (
        <span
          key={a}
          ref={el => { dotRefs.current[i] = el }}
          className="orbit-dot"
          style={place(a)}
        />
      ))}

      {sections.map((s, i) => {
        const Icon = s.icon
        const open = hovered?.id === s.id
        return (
          <Link
            key={s.id}
            ref={el => { tileRefs.current[i] = el }}
            href={s.href}
            className="orbit-tile pointer-events-auto"
            style={{ ...place(s.angle), zIndex: open ? 20 : 10 }}
            onPointerDown={e => { if (e.pointerType !== 'mouse') touchedAt.current = performance.now() }}
            onMouseEnter={e => show(s.id, e.currentTarget)}
            onMouseLeave={() => setHovered(null)}
            onFocus={e => {
              if (!e.currentTarget.matches(':focus-visible')) return
              focused.current = true
              show(s.id, e.currentTarget)
            }}
            onBlur={() => { focused.current = false; setHovered(null) }}
          >
            <Icon className="orbit-icon" strokeWidth={1.8} />
            <span className="orbit-label">{s.label}</span>
            {open && (
              <span className={`orbit-tip ${hovered.below ? 'top-full mt-2' : 'bottom-full mb-2'}`}>{s.preview}</span>
            )}
          </Link>
        )
      })}
    </div>
  )
}
