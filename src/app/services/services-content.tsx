'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight, BarChart3, Check, Code, Globe, Megaphone, Palette, Search, ShieldCheck, Smartphone,
} from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

import { CtaSection } from '@/components/sections/cta-section'
import { PageHero } from '@/components/sections/page-hero'
import { CountUp } from '@/components/ui/count-up'
import { useContent } from '@/hooks/use-content'

const ease = [0.22, 1, 0.36, 1] as const
const defaultIcons = [Globe, Smartphone, Search, Palette, Megaphone, Code, ShieldCheck, BarChart3]

const defaultImages = [
  'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
]

const defaultFeatures = [
  ['Design sur mesure', 'Mobile-first', 'Optimisé Google'],
  ['Interface intuitive', 'Sécurité renforcée', 'Évolutif'],
  ['Audit complet', 'Suivi de positionnement', 'Contenu stratégique'],
  ['Logo & charte', 'Supports print', 'Cohérence visuelle'],
  ['Stratégie sur mesure', 'Création de contenu', 'Reporting détaillé'],
  ['Code propre', 'API & intégrations', 'Architecture solide'],
  ['Mises à jour', 'Sauvegardes auto', 'Monitoring 24/7'],
  ['Tableaux de bord', 'KPIs clairs', 'Recommandations'],
]

const defaults = {
  hero: {
    eyebrow: 'Services',
    title: "Tout ce qu'il faut pour réussir en ligne",
    description: "Des prestations complètes, de la conception à l'accompagnement continu, adaptées à toutes les tailles d'entreprise.",
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80',
  },
  services: [
    { title: 'Création de site vitrine', description: 'Un site moderne, rapide et responsive qui présente clairement votre activité et inspire confiance à vos visiteurs.' },
    { title: 'Application web', description: 'Outils métier, plateformes de réservation, espaces clients : des applications pensées pour simplifier votre quotidien.' },
    { title: 'Référencement naturel (SEO)', description: 'Optimisation technique, contenu stratégique et suivi de positionnement pour gagner en visibilité sur Google.' },
    { title: 'Identité visuelle', description: 'Logo, charte graphique, supports de communication : une image cohérente qui vous ressemble.' },
    { title: 'Communication digitale', description: 'Stratégie de contenu, réseaux sociaux et campagnes pour développer votre audience en ligne.' },
    { title: 'Développement sur mesure', description: 'Intégrations, automatisations, API : des solutions techniques taillées pour vos besoins spécifiques.' },
    { title: 'Maintenance & sécurité', description: 'Mises à jour, sauvegardes, monitoring et corrections pour un site toujours performant et sécurisé.' },
    { title: 'Analyse & reporting', description: 'Tableaux de bord clairs pour suivre vos performances, comprendre vos visiteurs et ajuster votre stratégie.' },
  ],
}

const processSteps = [
  { label: 'Discovery', description: "On écoute, on cadre, on aligne objectifs et contraintes." },
  { label: 'Design', description: 'Architecture, wireframes, direction visuelle et prototypes interactifs.' },
  { label: 'Build', description: 'Développement propre, performant et accessible, livré par itérations.' },
  { label: 'Launch', description: 'Mise en ligne, formation, monitoring et accompagnement continu.' },
]

const trustStats = [
  { value: '120+', label: 'Projets livrés' },
  { value: '95%', label: 'Clients fidèles' },
  { value: '4.9/5', label: 'Note moyenne' },
  { value: '< 2j', label: 'Réponse moyenne' },
]

function ProcessSection() {
  return (
    <section className="border-b border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-background/60">Notre process</p>
            <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-[1] tracking-[-0.025em] sm:text-5xl lg:text-[3.25rem]">
              Une méthode{' '}
              <em className="font-serif font-semibold italic">éprouvée</em>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-background/70">
              Chaque mission suit le même cadre. Pas de surprise, pas de jargon : une trajectoire claire qui sécurise votre investissement.
            </p>
          </div>

          <motion.ol
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
            className="grid gap-px bg-background/10 sm:grid-cols-2"
          >
            {processSteps.map((step, i) => (
              <motion.li
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
                }}
                className="bg-foreground p-7 sm:p-8"
              >
                <p className="font-serif text-2xl italic text-background/60">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 font-serif text-2xl font-light leading-tight tracking-[-0.01em] sm:text-3xl">
                  {step.label}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-background/70">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}

function TrustStats() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {trustStats.map((s, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
              }}
              className="border-l border-border pl-5 lg:pl-7"
            >
              <p className="font-serif text-5xl font-light tracking-[-0.02em] text-foreground sm:text-6xl">
                <CountUp value={s.value} delay={i * 0.1} />
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ServicesShowcase({ services }: { services: any[] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="hidden border-b border-border/60 lg:block">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mb-14 max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Prestations</p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-[1] tracking-[-0.025em] text-foreground sm:text-5xl">
            Tout ce qu&apos;on{' '}
            <em className="font-serif font-semibold italic">sait faire</em>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
            Survolez une prestation pour en découvrir l&apos;univers.
          </p>
        </div>

        <div className="grid grid-cols-[1fr_1.1fr] gap-16">
          {/* Left: vertical interactive list */}
          <motion.ol
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            onMouseLeave={() => setActiveIndex(0)}
            className="border-t border-border"
          >
            {services.map((s: any, i: number) => {
              const Icon = defaultIcons[i] ?? Globe
              const features: string[] = s.features ?? defaultFeatures[i % defaultFeatures.length]
              const num = String(i + 1).padStart(2, '0')
              const isActive = activeIndex === i
              return (
                <motion.li
                  key={s.title || i}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                  }}
                  onMouseEnter={() => setActiveIndex(i)}
                  className="border-b border-border"
                >
                  <button
                    type="button"
                    className="group grid w-full grid-cols-[3rem_3rem_1fr_2.5rem] items-center gap-5 py-6 text-left transition-colors"
                  >
                    {/* Number */}
                    <span
                      className={`font-serif text-2xl italic transition-colors ${
                        isActive ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {num}
                    </span>

                    {/* Icon */}
                    <motion.span
                      animate={{
                        backgroundColor: isActive ? 'var(--foreground)' : 'transparent',
                        color: isActive ? 'var(--background)' : 'var(--foreground)',
                        scale: isActive ? 1.04 : 1,
                      }}
                      transition={{ duration: 0.3, ease }}
                      className="grid size-11 place-items-center rounded-xl border border-border"
                    >
                      <Icon className="size-5" aria-hidden />
                    </motion.span>

                    {/* Title */}
                    <motion.span
                      animate={{ x: isActive ? 6 : 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className={`font-serif text-2xl font-light leading-tight tracking-[-0.01em] transition-colors ${
                        isActive ? 'text-foreground' : 'text-foreground/70'
                      }`}
                    >
                      {s.title}
                    </motion.span>

                    {/* Arrow */}
                    <motion.span
                      animate={{
                        rotate: isActive ? 0 : -45,
                        opacity: isActive ? 1 : 0.4,
                      }}
                      transition={{ duration: 0.35, ease }}
                      className="grid size-10 place-items-center rounded-full border border-border text-foreground"
                    >
                      <ArrowUpRight className="size-4" />
                    </motion.span>
                  </button>

                  {/* Expanded features (only when active) */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ height: { duration: 0.35, ease }, opacity: { duration: 0.25, ease } }}
                        className="overflow-hidden"
                      >
                        <div className="ml-[6.5rem] pb-6 pr-6">
                          <p className="text-[14px] leading-relaxed text-muted-foreground">{s.description}</p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {features.map((f, fi) => (
                              <li
                                key={fi}
                                className="flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-[12px] text-foreground"
                              >
                                <Check className="size-3 text-foreground" strokeWidth={3} />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              )
            })}
          </motion.ol>

          {/* Right: sticky image preview */}
          <div className="relative">
            <div className="sticky top-32">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted shadow-[0_30px_60px_-25px_rgba(0,0,0,0.3)] ring-1 ring-black/5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={services[activeIndex]?.image ?? defaultImages[activeIndex % defaultImages.length]}
                      alt={services[activeIndex]?.title ?? ''}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      priority={activeIndex === 0}
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Number badge */}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`badge-${activeIndex}`}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.15em] text-neutral-900 shadow-md"
                  >
                    {String(activeIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>

                {/* Title overlay at bottom */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 pt-16">
                  <AnimatePresence mode="wait">
                    <motion.h3
                      key={`title-${activeIndex}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4, ease }}
                      className="font-serif text-3xl font-light italic text-white"
                    >
                      {services[activeIndex]?.title}
                    </motion.h3>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ServicesContent() {
  const { data } = useContent('services', defaults)
  const hero = data.hero ?? defaults.hero
  const services = data.services ?? defaults.services

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        image={hero.image}
        breadcrumb="Services"
      />

      <TrustStats />
      <ProcessSection />

      <ServicesShowcase services={services} />

      {/* Feature details section for mobile (showcase is desktop-first) */}
      <section className="border-b border-border/60 lg:hidden">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Détails</p>
          <h2 className="mt-3 font-serif text-3xl font-light leading-[1.1] tracking-[-0.02em] text-foreground sm:text-4xl">
            Ce que <em className="font-serif font-semibold italic">chaque service</em> inclut
          </h2>
          <ul className="mt-10 space-y-12">
            {services.map((s: any, i: number) => {
              const Icon = defaultIcons[i] ?? Globe
              const features: string[] = s.features ?? defaultFeatures[i % defaultFeatures.length]
              return (
                <li key={i}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-xl bg-foreground text-background">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <h3 className="font-serif text-2xl font-light tracking-[-0.01em] text-foreground">{s.title}</h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.description}</p>
                  <ul className="mt-4 space-y-2">
                    {features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-3 text-sm text-foreground">
                        <span className="grid size-4 shrink-0 place-items-center rounded-full bg-foreground text-background">
                          <Check className="size-2.5" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
