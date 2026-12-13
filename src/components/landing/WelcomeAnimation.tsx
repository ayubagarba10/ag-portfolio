'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function WelcomeAnimation({ onComplete }: { onComplete: () => void }) {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<'doors' | 'done'>('doors')

  // Under one second, and none at all for visitors who ask their device for less motion.
  useEffect(() => {
    const t = setTimeout(() => {
      setPhase('done')
      onComplete()
    }, reduced ? 0 : 600)
    return () => clearTimeout(t)
  }, [onComplete, reduced])

  return (
    <AnimatePresence>
      {phase === 'doors' && (
        <motion.div
          className="welcome-doors fixed inset-0 z-50 flex overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Left door */}
          <motion.div
            className="w-1/2 h-full bg-slate-900 "
            initial={{ x: 0 }}
            animate={{ x: '-100%' }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.76, 0, 0.24, 1] }}
          >
          </motion.div>

          {/* Right door */}
          <motion.div
            className="w-1/2 h-full bg-slate-900 "
            initial={{ x: 0 }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.76, 0, 0.24, 1] }}
          >
          </motion.div>

          {/* Center seam line */}
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-px bg-white/20"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
