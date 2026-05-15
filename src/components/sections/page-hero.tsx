'use client'

import { motion } from 'framer-motion'
import { ChevronRight, Home } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'



const ease = [0.22, 1, 0.36, 1] as const

type PageHeroProps = {
  eyebrow: string
  title: string
  description?: string
  image: string
  breadcrumb: string
}

function splitTitle(title: string) {
  const trimmed = title.trim()
  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) return { lead: '', tail: trimmed }
  return { lead: trimmed.slice(0, lastSpace), tail: trimmed.slice(lastSpace + 1) }
}

export function PageHero({ eyebrow, title, description, image, breadcrumb }: PageHeroProps) {
  const { lead, tail } = splitTitle(title)

  return (
    <section className="relative isolate overflow-hidden bg-[#E8EDE3] dark:bg-[#131713]">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60 dark:opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 50% at 80% 30%, rgba(220,235,210,0.7), transparent 60%), radial-gradient(ellipse 50% 40% at 10% 90%, rgba(180,210,180,0.45), transparent 60%)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden opacity-50 dark:block"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 50% at 80% 30%, rgba(80,110,80,0.35), transparent 60%), radial-gradient(ellipse 50% 40% at 10% 90%, rgba(60,90,60,0.3), transparent 60%)',
        }}
      />

      {/* Floating decorative shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ y: [0, -18, 0], x: [0, 12, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-20 top-12 size-56 rounded-full border-2 border-foreground/10 dark:border-foreground/15 sm:size-72"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -12, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-12 -left-16 size-48 rounded-full border-2 border-foreground/10 dark:border-foreground/15 sm:size-64"
        />
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.15, 1] }}
          transition={{
            rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
            scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute bottom-[18%] right-[8%] text-foreground/20"
        >
          <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2v20M2 12h20" strokeLinecap="round" />
          </svg>
        </motion.div>
        <motion.div
          animate={{ rotate: 360, y: [0, -8, 0] }}
          transition={{
            rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
            y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute left-[8%] top-[20%] size-14 border-2 border-foreground/15"
        />
        <motion.span
          animate={{ y: [0, -12, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[45%] top-[14%] block size-1 rounded-full bg-foreground/40"
        />
        <motion.span
          animate={{ y: [0, 14, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute right-[40%] bottom-[20%] block size-1 rounded-full bg-foreground/40"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Fil d'Ariane" className="pt-28 sm:pt-32 lg:pt-36">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-400">
            <li className="flex items-center gap-1.5">
              <Link
                href="/"
                className="flex items-center gap-1 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                <Home className="size-3" aria-hidden />
                <span>Accueil</span>
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight className="size-3 text-neutral-400 dark:text-neutral-600" aria-hidden />
              <span aria-current="page" className="font-medium text-neutral-900/80 dark:text-neutral-100/80">
                {breadcrumb}
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-12 pb-20 pt-12 sm:pb-24 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-28 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-600 dark:text-neutral-400">
              {eyebrow}
            </p>
            <h1 className="mt-5 text-balance font-serif text-5xl font-light leading-[0.95] tracking-[-0.025em] text-neutral-900 dark:text-neutral-50 sm:text-6xl lg:text-7xl">
              {lead}{' '}
              <em className="font-serif font-semibold italic text-neutral-900/90 dark:text-neutral-50/90">{tail}</em>
            </h1>
            {description && (
              <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-lg">
                {description}
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[420px] lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/50 bg-neutral-200 shadow-[0_30px_70px_-25px_rgba(20,15,10,0.35)] ring-1 ring-black/5">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 500px, 420px"
                priority
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  )
}
