'use client'

import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { useRef, type ReactNode, type MouseEvent } from 'react'

import { cn } from '@/lib/utils'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)

  // Soft dark spotlight in light mode, bright spotlight in dark mode (handled via dark: opacity)
  const lightGlow = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,0.08), transparent 60%)`
  const darkGlow = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.10), transparent 60%)`

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-500 hover:shadow-[0_18px_50px_-18px_rgba(0,0,0,0.25)]',
        className
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:hidden"
        style={{ background: lightGlow }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:block"
        style={{ background: darkGlow }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  )
}
