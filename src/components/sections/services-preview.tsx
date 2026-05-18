'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Globe, Palette, Search, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

import { useContent } from '@/hooks/use-content'

const defaultServices = [
  { title: 'Création de site web', desc: 'Sites vitrines modernes, responsive et optimisés pour convertir vos visiteurs en clients.' },
  { title: 'Référencement SEO', desc: 'Stratégie de contenu et optimisation technique pour apparaître en première page Google.' },
  { title: 'Identité visuelle', desc: 'Logo, charte graphique et supports cohérents qui reflètent votre image de marque.' },
  { title: 'Maintenance & support', desc: 'Mises à jour, sécurité et accompagnement continu pour garder votre site performant.' },
]

const defaultIcons = [Globe, Search, Palette, ShieldCheck]
const ease = [0.22, 1, 0.36, 1] as const

export function ServicesPreview() {
  const { data } = useContent('services', {
    hero: { eyebrow: 'Nos services' },
    services: defaultServices,
  })

  const services = (data.services ?? defaultServices).slice(0, 4)

  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          {/* Left: sticky intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Nos services
            </p>
            <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-[1] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[3.5rem]">
              Des solutions adaptées à votre{' '}
              <em className="font-serif font-semibold italic">activité</em>
            </h2>
            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
              Quel que soit votre secteur, nous vous aidons à développer votre présence et à atteindre vos objectifs.
            </p>

            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="mt-8 w-fit"
            >
              <Link
                href="/services"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background shadow-sm transition-colors hover:bg-foreground/85"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Voir tous nos services
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: vertical numbered list of services */}
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
            }}
            className="border-t border-border"
          >
            {services.map((s: any, i: number) => {
              const Icon = defaultIcons[i] ?? Globe
              const num = String(i + 1).padStart(2, '0')
              return (
                <motion.li
                  key={s.title || i}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
                  }}
                  className="group relative border-b border-border"
                >
                  <Link
                    href="/services"
                    className="grid grid-cols-[2.5rem_3rem_1fr_2.5rem] items-center gap-4 py-7 transition-colors hover:bg-muted/40 sm:grid-cols-[3rem_3.5rem_1fr_3rem] sm:gap-5 sm:py-8"
                  >
                    {/* Number */}
                    <span className="font-serif text-xl italic text-muted-foreground sm:text-2xl">
                      {num}
                    </span>

                    {/* Icon */}
                    <motion.span
                      whileHover={{ rotate: -8, scale: 1.08 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                      className="grid size-11 place-items-center rounded-xl bg-foreground text-background"
                    >
                      <Icon className="size-5" aria-hidden />
                    </motion.span>

                    {/* Title + desc */}
                    <div className="min-w-0">
                      <motion.h3
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                        className="font-serif text-xl font-light leading-tight tracking-[-0.01em] text-foreground sm:text-2xl"
                      >
                        {s.title}
                      </motion.h3>
                      <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
                        {s.desc || s.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    <span className="grid size-9 place-items-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background sm:size-10">
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
