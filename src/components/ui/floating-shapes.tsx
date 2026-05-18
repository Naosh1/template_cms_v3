'use client'

import { motion } from 'framer-motion'

import { cn } from '@/lib/utils'

type FloatingShapesProps = {
  variant?: 'minimal' | 'default' | 'rich'
  /** Position quadrants to favor — useful to avoid overlapping content */
  bias?: 'corners' | 'edges' | 'scattered'
  className?: string
}

/**
 * Subtle decorative animated shapes for section backgrounds.
 * - SEO safe: aria-hidden, no text content, no DOM semantics
 * - Theme aware: uses foreground at low opacity, adapts to dark mode
 * - Performance: simple transforms, GPU-accelerated, no layout thrash
 * - Non-interactive: pointer-events-none
 */
export function FloatingShapes({
  variant = 'default',
  bias = 'scattered',
  className,
}: FloatingShapesProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 overflow-hidden',
        className
      )}
    >
      {/* Large outlined circle */}
      <motion.div
        animate={{ y: [0, -16, 0], x: [0, 10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className={cn(
          'absolute size-56 rounded-full border-2 border-foreground/[0.07] dark:border-foreground/[0.10]',
          bias === 'corners' ? '-right-24 top-8' : '-right-20 top-10',
          variant === 'rich' && 'size-72'
        )}
      />

      {/* Medium outlined square (rotating) */}
      <motion.div
        animate={{ rotate: 360, y: [0, -8, 0] }}
        transition={{
          rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
          y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute left-[6%] top-[14%] size-12 border-2 border-foreground/[0.10] dark:border-foreground/[0.14]"
      />

      {/* Small rotating cross */}
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.15, 1] }}
        transition={{
          rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
          scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-[18%] right-[8%] text-foreground/[0.14] dark:text-foreground/[0.18]"
      >
        <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v20M2 12h20" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Floating dots */}
      <motion.span
        animate={{ y: [0, -12, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[42%] top-[12%] block size-1 rounded-full bg-foreground/30"
      />
      <motion.span
        animate={{ y: [0, 14, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute right-[35%] bottom-[20%] block size-1 rounded-full bg-foreground/30"
      />

      {variant !== 'minimal' && (
        <>
          {/* Bottom-left circle */}
          <motion.div
            animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className={cn(
              'absolute -bottom-12 -left-16 size-44 rounded-full border-2 border-foreground/[0.07] dark:border-foreground/[0.10]',
              variant === 'rich' && 'size-60'
            )}
          />

          {/* Tiny triangle */}
          <motion.div
            animate={{ rotate: -360, y: [0, 10, 0] }}
            transition={{
              rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute right-[20%] top-[55%] text-foreground/[0.12] dark:text-foreground/[0.16]"
          >
            <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 3 22 20 H2 Z" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </>
      )}

      {variant === 'rich' && (
        <>
          {/* Drifting horizontal line */}
          <motion.div
            animate={{ x: ['-50%', '100%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute left-0 top-[30%] h-px w-32 bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
          />
          {/* Extra dot */}
          <motion.span
            animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="absolute left-[25%] bottom-[14%] block size-[5px] rounded-full bg-foreground/20"
          />
        </>
      )}
    </div>
  )
}
