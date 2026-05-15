'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

import { siteConfig } from '@/lib/seo'

const ease = [0.22, 1, 0.36, 1] as const
const STORAGE_KEY = 'intro-seen'

export function IntroOverlay() {
  const [mounted, setMounted] = useState(false)
  const [show, setShow] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (typeof window === 'undefined') return
    const seen = sessionStorage.getItem(STORAGE_KEY)
    if (!seen) setShow(true)
  }, [])

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, '1')
    setShow(false)
  }

  useEffect(() => {
    if (!show) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault()
        dismiss()
      }
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [show])

  if (!mounted) return null

  return (
    <AnimatePresence mode="wait">
      {show ? (
        <motion.button
          key="intro"
          type="button"
          aria-label="Entrer dans le site"
          aria-hidden="true"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.95, ease }}
          className="fixed inset-0 z-[10000] flex w-full flex-col items-center justify-center overflow-hidden bg-neutral-950 font-sans text-neutral-50 outline-none"
        >
          {/* Animated white shapes */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            {/* Large drifting circle outline (top-left) */}
            <motion.div
              animate={{ x: [0, 120, -40, 0], y: [0, -60, 80, 0], rotate: [0, 180, 360] }}
              transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-20 top-[10%] size-72 rounded-full border-2 border-white/30"
            />

            {/* Medium circle outline (top-right) */}
            <motion.div
              animate={{ y: [-40, 50, -40], x: [0, -60, 0], rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-[8%] top-[14%] size-40 rounded-full border-2 border-white/35"
            />

            {/* Small filled circle drifting (right) */}
            <motion.div
              animate={{ y: [0, 140, -40, 0], x: [0, -80, 30, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-[18%] top-[40%] size-3 rounded-full bg-white/70"
            />

            {/* Rotating outlined square (bottom-left) */}
            <motion.div
              animate={{ rotate: 360, x: [0, 80, -20, 0], y: [0, -40, 60, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-[18%] left-[10%] size-32 border-2 border-white/25"
            />

            {/* Small rotating diamond (left-center) */}
            <motion.div
              animate={{ rotate: -360, scale: [1, 1.3, 1] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-[6%] top-[55%] size-6 rotate-45 border-2 border-white/40"
            />

            {/* Horizontal line drifting */}
            <motion.div
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute right-0 top-[28%] h-px w-32 bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />
            <motion.div
              animate={{ x: ['100%', '-100%'] }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 bottom-[32%] h-px w-40 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

            {/* Tiny stars/dots floating */}
            <motion.div
              animate={{ y: [0, -30, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-[20%] top-[30%] size-1 rounded-full bg-white"
            />
            <motion.div
              animate={{ y: [0, 40, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute right-[28%] top-[68%] size-1 rounded-full bg-white"
            />
            <motion.div
              animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute left-[42%] bottom-[20%] size-1 rounded-full bg-white"
            />
            <motion.div
              animate={{ y: [0, 25, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute right-[15%] bottom-[14%] size-1.5 rounded-full bg-white"
            />

            {/* Large slow rotating ring (centered, faint) */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-1/2 size-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-1/2 size-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
            />

            {/* Cross/plus shape rotating (bottom-right) */}
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-[22%] right-[12%]"
            >
              <svg viewBox="0 0 24 24" className="size-10 text-white/30" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2v20M2 12h20" strokeLinecap="round" />
              </svg>
            </motion.div>

            {/* Triangle outline (top-center area) */}
            <motion.div
              animate={{ rotate: -360, y: [0, 30, 0] }}
              transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-[55%] top-[18%]"
            >
              <svg viewBox="0 0 24 24" className="size-14 text-white/25" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 3 22 20 H2 Z" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </div>

          {/* Center mark */}
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="grid size-14 place-items-center rounded-2xl bg-white text-neutral-950 shadow-[0_20px_60px_-15px_rgba(255,255,255,0.25)]"
            >
              <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
                <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease, delay: 0.3 }}
              className="mt-6 overflow-hidden text-balance font-sans text-5xl font-light leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[6.5rem]"
            >
              {siteConfig.name.trim()}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease, delay: 0.6 }}
              className="mt-3 max-w-md text-center text-sm text-neutral-400 sm:text-base"
            >
              {siteConfig.description}
            </motion.p>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.8 }}
            className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-2 text-neutral-400"
          >
            <span className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]">
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block size-1.5 rounded-full bg-white"
              />
              Cliquez pour entrer
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-600">
              ou appuyez sur Entrée
            </span>
          </motion.div>
        </motion.button>
      ) : null}
    </AnimatePresence>
  )
}
