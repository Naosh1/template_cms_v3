'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { useContent } from '@/hooks/use-content'
import { siteConfig } from '@/lib/seo'

const ease = [0.22, 1, 0.36, 1] as const
const INTERVAL = 5000

const defaults = {
  eyebrow: 'Bienvenue',
  title: 'Votre partenaire pour réussir en ligne',
  description:
    'Nous accompagnons les entreprises avec des solutions sur mesure, pensées pour durer. Présence digitale, performance et clarté.',
  button1: 'Prendre contact',
  button2: 'Découvrir nos services',
  images: [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=2000&q=80',
    'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&h=2000&q=80',
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&h=2000&q=80',
    'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&h=2000&q=80',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&h=2000&q=80',
  ],
}

function splitTitle(title: string) {
  const trimmed = title.trim()
  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) return { lead: '', tail: trimmed }
  return { lead: trimmed.slice(0, lastSpace), tail: trimmed.slice(lastSpace + 1) }
}

const socialIcons = [
  {
    name: 'TikTok',
    path: 'M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-2.8v11.39a2.49 2.49 0 0 1-2.5 2.5 2.5 2.5 0 0 1 0-5 2.6 2.6 0 0 1 .79.13V9.16a5.62 5.62 0 0 0-.79-.05A5.39 5.39 0 0 0 4.85 14.5 5.39 5.39 0 0 0 10.24 19.9a5.39 5.39 0 0 0 5.39-5.4V8.95a7.07 7.07 0 0 0 4.13 1.32V7.47a4.27 4.27 0 0 1-3.16-1.65Z',
  },
  {
    name: 'Instagram',
    path: 'M12 2.16c3.2 0 3.58 0 4.85.07 1.17.05 1.8.25 2.23.42a3.7 3.7 0 0 1 1.38.9 3.7 3.7 0 0 1 .9 1.38c.16.42.36 1.06.42 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.06 1.17-.26 1.8-.42 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.06.36-2.23.42-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.06-1.8-.26-2.23-.42a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.42-2.23-.06-1.27-.07-1.65-.07-4.85s0-3.58.07-4.85c.06-1.17.26-1.8.42-2.23.2-.55.5-1 .9-1.38.38-.4.83-.7 1.38-.9.42-.17 1.06-.37 2.23-.42 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33 0 7.05.07 5.78.13 4.9.33 4.14.63a5.85 5.85 0 0 0-2.13 1.38A5.85 5.85 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.32.8.74 1.48 1.38 2.13a5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.85 5.85 0 0 0 2.13-1.38 5.85 5.85 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.84 5.84 0 0 0-1.38-2.13A5.85 5.85 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z',
  },
  {
    name: 'X',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z',
  },
  {
    name: 'Pinterest',
    path: 'M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.39.04-3.42.22-.93 1.4-5.94 1.4-5.94s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.03 0 1.52.77 1.52 1.69 0 1.03-.65 2.57-1 4-.28 1.2.6 2.18 1.78 2.18 2.14 0 3.78-2.26 3.78-5.51 0-2.88-2.07-4.9-5.03-4.9-3.42 0-5.43 2.57-5.43 5.22 0 1.04.4 2.15.9 2.75.1.12.11.22.08.34l-.33 1.36c-.05.22-.17.27-.4.16-1.5-.7-2.43-2.88-2.43-4.64 0-3.77 2.74-7.25 7.9-7.25 4.15 0 7.37 2.96 7.37 6.91 0 4.12-2.6 7.44-6.21 7.44-1.21 0-2.36-.63-2.75-1.38l-.75 2.84c-.27 1.04-1 2.35-1.5 3.15A12 12 0 1 0 12 0Z',
  },
  {
    name: 'Threads',
    path: 'M17.92 11.36c-.1-.05-.2-.09-.3-.13-.18-3.28-1.97-5.16-4.97-5.18h-.04c-1.8 0-3.29.77-4.21 2.16l1.66 1.13c.69-1.04 1.76-1.26 2.55-1.26h.03c.99.01 1.74.3 2.22.85.36.41.6.97.71 1.69-.83-.14-1.74-.18-2.7-.13-2.74.16-4.51 1.76-4.39 4 .06 1.13.62 2.11 1.58 2.74.81.53 1.85.79 2.94.73 1.43-.08 2.55-.62 3.34-1.62.6-.76.97-1.74 1.14-2.97.69.42 1.2.97 1.49 1.63.49 1.12.52 2.96-.98 4.46-1.31 1.31-2.89 1.88-5.27 1.9-2.64-.02-4.64-.87-5.94-2.51-1.21-1.54-1.84-3.76-1.87-6.6.03-2.84.66-5.06 1.87-6.6 1.3-1.64 3.3-2.49 5.94-2.5 2.66.02 4.7.87 6.05 2.53.66.82 1.16 1.84 1.49 3.03l1.96-.52c-.4-1.46-1.03-2.72-1.87-3.76-1.74-2.14-4.27-3.24-7.53-3.26h-.01c-3.25.02-5.76 1.12-7.45 3.28C2.59 5.83 1.81 8.48 1.78 11.99v.02c.03 3.51.81 6.16 2.32 7.86 1.7 2.16 4.2 3.26 7.45 3.28h.01c2.89-.02 4.93-.78 6.6-2.46 2.2-2.2 2.13-4.95 1.41-6.65-.52-1.21-1.51-2.2-2.85-2.86Zm-5.19 4.92c-1.2.07-2.45-.47-2.51-1.62-.04-.85.61-1.81 2.59-1.92.22-.01.45-.02.66-.02.71 0 1.38.07 1.99.2-.23 2.85-1.56 3.3-2.73 3.36Z',
  },
]

function SocialIcon({ name, path }: { name: string; path: string }) {
  return (
    <span
      title={name}
      className="grid size-6 place-items-center rounded-md text-neutral-900 transition-transform hover:scale-110 dark:text-neutral-100"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d={path} />
      </svg>
    </span>
  )
}

export function HeroSection() {
  const { data } = useContent('home', { hero: defaults })
  const hero = data.hero ?? defaults
  const images = (hero.images ?? defaults.images).slice(0, 5)
  const [current, setCurrent] = useState(0)
  const { lead, tail } = splitTitle(hero.title)

  useEffect(() => {
    if (images.length <= 1) return
    const id = setInterval(() => {
      setCurrent((p) => (p + 1) % images.length)
    }, INTERVAL)
    return () => clearInterval(id)
  }, [images.length])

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
        {/* Large outlined circle - top right */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 top-16 size-72 rounded-full border-2 border-foreground/10 dark:border-foreground/15 sm:size-96"
        />

        {/* Medium outlined circle - bottom left */}
        <motion.div
          animate={{ y: [0, 25, 0], x: [0, -15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-16 -left-20 size-56 rounded-full border-2 border-foreground/10 dark:border-foreground/15 sm:size-72"
        />

        {/* Small filled dot - drifting */}
        <motion.div
          animate={{ y: [0, -40, 0], x: [0, 30, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[18%] top-[40%] size-2 rounded-full bg-foreground/30"
        />

        {/* Rotating square outline */}
        <motion.div
          animate={{ rotate: 360, y: [0, -10, 0] }}
          transition={{
            rotate: { duration: 35, repeat: Infinity, ease: 'linear' },
            y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute left-[6%] top-[18%] size-12 border-2 border-foreground/15 sm:size-16"
        />

        {/* Small rotating cross/plus */}
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.15, 1] }}
          transition={{
            rotate: { duration: 22, repeat: Infinity, ease: 'linear' },
            scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute bottom-[22%] right-[8%] text-foreground/20"
        >
          <svg viewBox="0 0 24 24" className="size-10 sm:size-14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2v20M2 12h20" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* Drifting horizontal line */}
        <motion.div
          animate={{ x: ['-50%', '100%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute left-0 top-[25%] h-px w-40 bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
        />
        <motion.div
          animate={{ x: ['100%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="absolute right-0 bottom-[30%] h-px w-48 bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
        />

        {/* Tiny floating dots */}
        <motion.span
          animate={{ y: [0, -14, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[42%] top-[12%] block size-1 rounded-full bg-foreground/40"
        />
        <motion.span
          animate={{ y: [0, 18, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute left-[35%] bottom-[18%] block size-1 rounded-full bg-foreground/40"
        />
        <motion.span
          animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="absolute right-[35%] top-[60%] block size-[5px] rounded-full bg-foreground/20"
        />

        {/* Triangle outline */}
        <motion.div
          animate={{ rotate: -360, y: [0, 12, 0] }}
          transition={{
            rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
            y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute bottom-[12%] left-[42%] text-foreground/15"
        >
          <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 3 22 20 H2 Z" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-36">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease }}
          className="relative"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-black/[0.06] px-3 py-1.5 backdrop-blur-sm dark:bg-white/10">
            {socialIcons.map((s) => (
              <SocialIcon key={s.name} {...s} />
            ))}
          </div>

          <h1 className="mt-7 text-balance font-serif text-5xl font-light leading-[0.95] tracking-[-0.025em] text-neutral-900 dark:text-neutral-50 sm:text-6xl lg:text-[5.25rem]">
            {lead}{' '}
            <em className="font-serif font-semibold italic text-neutral-900 dark:text-neutral-50/90">{tail}</em>
          </h1>

          <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }}>
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {hero.button1}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full dark:via-neutral-900/15"
                />
              </Link>
            </motion.div>
            {hero.button2 ? (
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-neutral-700 underline-offset-4 transition hover:text-neutral-900 hover:underline dark:text-neutral-300 dark:hover:text-neutral-50"
              >
                {hero.button2}
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ) : null}
          </div>
        </motion.div>

        {/* Right column - phone mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]"
        >
          <div className="relative aspect-[9/16] overflow-hidden rounded-[2.75rem] border border-white/50 bg-neutral-200 shadow-[0_30px_70px_-25px_rgba(20,15,10,0.4)] ring-1 ring-black/5">
            <AnimatePresence initial={false}>
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={images[current]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, 340px"
                  className="object-cover"
                  priority={current === 0}
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-4 top-3.5 flex gap-1">
              {images.map((_, i) => (
                <div
                  key={i}
                  className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35"
                >
                  <motion.div
                    key={`${current}-${i}`}
                    className="h-full bg-white"
                    initial={{ width: i < current ? '100%' : '0%' }}
                    animate={{
                      width: i < current ? '100%' : i === current ? '100%' : '0%',
                    }}
                    transition={{
                      duration: i === current ? INTERVAL / 1000 : 0,
                      ease: 'linear',
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="absolute left-4 top-7 flex items-center gap-2">
              <div className="size-7 rounded-full bg-gradient-to-br from-amber-300 via-rose-400 to-fuchsia-500 ring-2 ring-white/60" />
              <span className="text-[13px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                {siteConfig.name.toLowerCase().replace(/\s+/g, '')}{' '}
                <span className="opacity-70">· 6h</span>
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          <div className="absolute -bottom-7 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-2xl bg-neutral-900 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)]">
            <svg viewBox="0 0 24 24" className="size-6 text-white" fill="currentColor">
              <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>
      </div>

      {images.length > 1 ? (
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 lg:hidden">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === current ? 'w-8 bg-neutral-900' : 'w-4 bg-neutral-900/30'
              }`}
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}
