'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Globe, Palette, Search, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

import { FloatingShapes } from '@/components/ui/floating-shapes'
import { SectionTitle } from '@/components/ui/section-title'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { useContent } from '@/hooks/use-content'

const defaultServices = [
  { title: 'Création de site web', desc: 'Sites vitrines modernes, responsive et optimisés pour convertir vos visiteurs en clients.' },
  { title: 'Référencement SEO', desc: 'Stratégie de contenu et optimisation technique pour apparaître en première page Google.' },
  { title: 'Identité visuelle', desc: 'Logo, charte graphique et supports cohérents qui reflètent votre image de marque.' },
  { title: 'Maintenance & support', desc: 'Mises à jour, sécurité et accompagnement continu pour garder votre site performant.' },
]

const defaultIcons = [Globe, Search, Palette, ShieldCheck]

const ease = [0.22, 1, 0.36, 1] as const

const gridVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
}

export function ServicesPreview() {
  const { data } = useContent('services', {
    hero: { eyebrow: 'Nos services' },
    services: defaultServices,
  })

  const services = (data.services ?? defaultServices).slice(0, 4)

  return (
    <section className="relative isolate overflow-hidden border-b border-border/60">
      <FloatingShapes variant="minimal" />
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionTitle
          eyebrow="Nos services"
          title="Des solutions adaptées à votre activité"
          description="Quel que soit votre secteur, nous vous aidons à développer votre présence et à atteindre vos objectifs."
        />
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-5 sm:grid-cols-2"
        >
          {services.map((s: any, i: number) => {
            const Icon = defaultIcons[i] ?? Globe
            return (
              <motion.div key={s.title || i} variants={cardVariants}>
                <SpotlightCard className="h-full">
                  <div className="flex h-full flex-col gap-3 p-6">
                    <motion.span
                      whileHover={{ rotate: -8, scale: 1.08 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                      className="flex size-11 items-center justify-center rounded-xl bg-foreground text-background"
                    >
                      <Icon className="size-5" aria-hidden />
                    </motion.span>
                    <h3 className="font-serif text-2xl font-normal leading-tight">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {s.desc || s.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </motion.div>
        <div className="mt-12 flex justify-center">
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          >
            <Link
              href="/services"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background shadow-sm transition-colors hover:bg-foreground/85"
            >
              <span className="relative z-10 flex items-center gap-2">
                Voir tous nos services
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
