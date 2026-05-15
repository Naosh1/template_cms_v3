'use client'

import { motion } from 'framer-motion'
import {
  BarChart3, Check, Code, Globe, Megaphone, Palette, Search, ShieldCheck, Smartphone,
} from 'lucide-react'
import Image from 'next/image'

import { CtaSection } from '@/components/sections/cta-section'
import { PageHero } from '@/components/sections/page-hero'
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

      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="space-y-24 lg:space-y-32">
            {services.map((s: any, i: number) => {
              const Icon = defaultIcons[i] ?? Globe
              const img = s.image ?? defaultImages[i % defaultImages.length]
              const features: string[] = s.features ?? defaultFeatures[i % defaultFeatures.length]
              const num = String(i + 1).padStart(2, '0')
              const isReversed = i % 2 === 1

              return (
                <motion.article
                  key={s.title || i}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.7, ease }}
                  className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
                >
                  {/* Image */}
                  <motion.div
                    initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease, delay: 0.1 }}
                    className={`relative ${isReversed ? 'lg:order-2' : ''}`}
                  >
                    <div className="group relative overflow-hidden rounded-3xl bg-muted shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
                      <div className="relative aspect-[5/4]">
                        <Image
                          src={img}
                          alt={s.title}
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          loading={i < 2 ? 'eager' : 'lazy'}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                      {/* Number pill */}
                      <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.15em] text-neutral-900 shadow-md">
                        {num}
                      </span>
                    </div>
                  </motion.div>

                  {/* Text content */}
                  <motion.div
                    initial={{ opacity: 0, x: isReversed ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease, delay: 0.2 }}
                    className={isReversed ? 'lg:order-1' : ''}
                  >
                    {/* Icon */}
                    <span className="grid size-12 place-items-center rounded-2xl bg-foreground text-background">
                      <Icon className="size-5" aria-hidden />
                    </span>

                    {/* Title */}
                    <h2 className="mt-6 text-balance font-serif text-4xl font-light leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl">
                      {s.title}
                    </h2>

                    {/* Description */}
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {s.description}
                    </p>

                    {/* Feature list */}
                    {features.length > 0 && (
                      <ul className="mt-7 space-y-3">
                        {features.map((f, fi) => (
                          <li key={fi} className="flex items-center gap-3 text-[15px] text-foreground">
                            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-foreground text-background">
                              <Check className="size-3" strokeWidth={3} />
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
