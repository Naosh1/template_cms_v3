'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie, X } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
  }

  const handleRefuse = () => {
    localStorage.setItem('cookie-consent', 'refused')
    setVisible(false)
  }

  const handleClose = () => {
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0, scale: 0.92 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, mass: 0.8 }}
          className="fixed bottom-6 left-6 z-[100] w-[440px] max-w-[calc(100vw-3rem)]"
          role="dialog"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-desc"
        >
          <div className="relative overflow-hidden rounded-lg bg-neutral-950 p-5 text-neutral-100 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
            {/* Animated background glow */}
            <motion.div
              aria-hidden
              animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -left-10 -top-10 size-32 rounded-full bg-white/[0.04] blur-2xl"
            />

            {/* Close X */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fermer"
              className="absolute right-3 top-3 grid size-7 place-items-center rounded-full text-neutral-400 transition-all hover:rotate-90 hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>

            <div className="relative flex items-center gap-4">
              {/* Animated icon with floating crumbs */}
              <div className="relative shrink-0">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 14, delay: 0.15 }}
                  className="grid size-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/15"
                >
                  <motion.div
                    animate={{ rotate: [0, -8, 8, -5, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                  >
                    <Cookie className="size-5 text-white" strokeWidth={2} aria-hidden />
                  </motion.div>
                </motion.div>

                {/* Floating crumbs around icon */}
                <motion.span
                  aria-hidden
                  animate={{ y: [-2, -10, -2], opacity: [0.4, 1, 0.4], x: [0, 4, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -right-1 -top-1 size-1 rounded-full bg-amber-300"
                />
                <motion.span
                  aria-hidden
                  animate={{ y: [0, -8, 0], opacity: [0.3, 1, 0.3], x: [-2, 2, -2] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                  className="absolute -left-1 top-2 size-1 rounded-full bg-amber-200"
                />
                <motion.span
                  aria-hidden
                  animate={{ y: [-1, -6, -1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                  className="absolute -right-0.5 bottom-1 size-[3px] rounded-full bg-amber-400"
                />
              </div>

              {/* Body */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.25 }}
                className="flex-1 pr-6"
              >
                <p id="cookie-title" className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                  Cookies
                </p>
                <p id="cookie-desc" className="mt-1 text-[13px] leading-relaxed text-neutral-300">
                  <span className="font-semibold text-white">Nous utilisons des cookies</span>{' '}
                  pour améliorer votre expérience.
                </p>
              </motion.div>
            </div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.4 }}
              className="relative mt-4 flex gap-2.5"
            >
              <motion.button
                type="button"
                onClick={handleAccept}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="group relative flex-1 overflow-hidden rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
              >
                <span className="relative z-10">Accepter</span>
                <span
                  aria-hidden
                  className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-neutral-200 to-transparent transition-transform duration-500 group-hover:translate-x-[100%]"
                />
              </motion.button>
              <motion.button
                type="button"
                onClick={handleRefuse}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="flex-1 rounded-md border border-white/20 bg-transparent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/10"
              >
                Refuser
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
