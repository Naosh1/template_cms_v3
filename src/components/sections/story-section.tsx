'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { useContent } from '@/hooks/use-content'

const ease = [0.22, 1, 0.36, 1] as const

const defaults = {
  eyebrow: 'Notre histoire',
  year: 'Depuis 2014',
  title: 'Une démarche simple, des résultats durables',
  paragraph1:
    "Depuis nos débuts, nous croyons qu'un bon site commence par une bonne écoute. Nous prenons le temps de comprendre votre métier, vos clients et vos objectifs avant de concevoir quoi que ce soit.",
  paragraph2:
    'Le résultat : des projets qui vous ressemblent, qui parlent à votre audience, et qui travaillent pour vous 24h/24.',
  image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
}

function splitTitle(title: string) {
  const trimmed = title.trim()
  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) return { lead: '', tail: trimmed }
  return { lead: trimmed.slice(0, lastSpace), tail: trimmed.slice(lastSpace + 1) }
}

export function StorySection() {
  const { data } = useContent('home', { story: defaults })
  const story = data.story ?? defaults
  const { lead, tail } = splitTitle(story.title ?? defaults.title)

  return (
    <section className="border-b border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        {/* Top bar: eyebrow + year, separated by a thin line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
          className="flex items-center gap-4 border-t border-border pt-5"
        >
          <span className="flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-foreground" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-foreground/80">
              {story.eyebrow ?? defaults.eyebrow}
            </span>
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          <span className="font-serif text-base italic text-muted-foreground">
            {story.year ?? defaults.year}
          </span>
        </motion.div>

        {/* Big editorial title */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
          className="mt-10 max-w-5xl text-balance font-serif text-4xl font-light leading-[1.02] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[4.5rem] lg:leading-[1.05]"
        >
          {lead}{' '}
          <em className="font-serif font-semibold italic text-foreground/90">{tail}</em>
        </motion.h2>

        {/* Asymmetric content grid: image left, paragraphs + CTA right */}
        <div className="mt-16 grid items-end gap-10 lg:mt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease, delay: 0.15 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-background shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] ring-1 ring-black/5 lg:aspect-[5/4]">
              <Image
                src={story.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>

            {/* Floating numbered badge */}
            <div className="absolute -top-5 left-6 flex items-center gap-3 rounded-full bg-foreground px-4 py-2.5 text-background shadow-lg">
              <span className="font-serif text-sm italic text-background/70">01</span>
              <span className="h-3 w-px bg-background/30" />
              <span className="text-[11px] font-medium uppercase tracking-[0.18em]">Chapitre</span>
            </div>
          </motion.div>

          {/* Paragraphs + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease, delay: 0.2 }}
            className="flex flex-col gap-7"
          >
            {/* Pull-quote style first paragraph */}
            <p className="font-serif text-xl font-light italic leading-snug tracking-[-0.01em] text-foreground sm:text-2xl">
              &ldquo;{story.paragraph1}&rdquo;
            </p>

            {/* Second paragraph */}
            <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {story.paragraph2}
            </p>

            {/* CTA */}
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="mt-2 w-fit"
            >
              <Link
                href="/a-propos"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-foreground bg-transparent px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Lire notre histoire
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
