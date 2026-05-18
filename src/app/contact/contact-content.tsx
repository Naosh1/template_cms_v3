'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Calendar, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useContent } from '@/hooks/use-content'
import { siteConfig } from '@/lib/seo'

const ease = [0.22, 1, 0.36, 1] as const

const defaults = {
  hero: {
    eyebrow: 'Contact',
    title: 'Parlons de votre projet',
    description:
      "Remplissez le formulaire ou contactez-nous directement. Nous répondons sous 24h ouvrées.",
    image: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1920&q=80',
  },
  info: {
    phone: siteConfig.phone,
    email: siteConfig.email,
    street: siteConfig.address.street,
    postalCode: siteConfig.address.postalCode,
    city: siteConfig.address.city,
  },
}

export function ContactContent() {
  const { data } = useContent('contact', defaults)
  const hero = data.hero ?? defaults.hero
  const info = data.info ?? defaults.info

  const phone = info.phone || siteConfig.phone
  const email = info.email || siteConfig.email
  const street = info.street || siteConfig.address.street
  const postalCode = info.postalCode || siteConfig.address.postalCode
  const city = info.city || siteConfig.address.city

  return (
    <>
      {/* Split-screen hero with form */}
      <section className="relative isolate min-h-screen overflow-hidden bg-background">
        <div className="mx-auto grid min-h-screen max-w-7xl px-4 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8 lg:pt-36">
          {/* Left: editorial intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease }}
            className="flex flex-col justify-between pb-16 lg:pb-24 lg:pr-8"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                {hero.eyebrow}
              </p>
              <h1 className="mt-6 text-balance font-serif text-5xl font-light leading-[0.95] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-[5.5rem]">
                {(() => {
                  const t = hero.title.trim()
                  const lastSpace = t.lastIndexOf(' ')
                  return lastSpace === -1 ? (
                    <em className="font-semibold italic">{t}</em>
                  ) : (
                    <>
                      {t.slice(0, lastSpace)}{' '}
                      <em className="font-serif font-semibold italic">{t.slice(lastSpace + 1)}</em>
                    </>
                  )
                })()}
              </h1>
              <p className="mt-8 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {hero.description}
              </p>
            </div>

            {/* Contact channels */}
            <ul className="mt-12 space-y-1 border-t border-border lg:mt-0">
              <li>
                <a
                  href={`tel:${phone}`}
                  className="group flex items-center justify-between gap-4 border-b border-border py-5 transition-colors hover:bg-muted/40"
                >
                  <span className="flex items-center gap-4">
                    <Phone className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                    <span className="text-base font-medium text-foreground">{phone}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="group flex items-center justify-between gap-4 border-b border-border py-5 transition-colors hover:bg-muted/40"
                >
                  <span className="flex items-center gap-4">
                    <Mail className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                    <span className="text-base font-medium text-foreground">{email}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </a>
              </li>
              <li>
                <div className="flex items-center gap-4 border-b border-border py-5">
                  <MapPin className="size-4 text-muted-foreground" />
                  <span className="text-base font-medium text-foreground">
                    {street}, {postalCode} {city}
                  </span>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-4 py-5">
                  <Calendar className="size-4 text-muted-foreground" />
                  <span className="text-base font-medium text-foreground">
                    Lun-Ven, 9h-18h
                  </span>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Right: form on dark surface */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="relative pb-16 lg:pb-24"
          >
            <div className="relative overflow-hidden rounded-3xl bg-foreground p-8 text-background shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)] sm:p-10 lg:sticky lg:top-32">
              {/* Decorative floating shapes inside the dark card */}
              <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
                <motion.div
                  animate={{ y: [0, -15, 0], rotate: 360 }}
                  transition={{
                    y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
                    rotate: { duration: 40, repeat: Infinity, ease: 'linear' },
                  }}
                  className="absolute -right-16 -top-16 size-56 rounded-full border border-background/10"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="absolute -bottom-12 -left-8 size-36 rounded-full border border-background/8"
                />
              </div>

              <div className="relative">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-background/60">
                  Formulaire
                </p>
                <h2 className="mt-3 font-serif text-3xl font-light leading-tight tracking-[-0.015em] sm:text-4xl">
                  Envoyer un{' '}
                  <em className="font-serif font-semibold italic">message</em>
                </h2>

                <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstname" className="text-background/80 text-xs font-medium uppercase tracking-[0.12em]">Prénom</Label>
                      <Input id="firstname" name="firstname" placeholder="Jean" autoComplete="given-name" className="h-11 rounded-xl border-background/15 bg-background/5 text-background placeholder:text-background/40 focus-visible:border-background/40" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastname" className="text-background/80 text-xs font-medium uppercase tracking-[0.12em]">Nom</Label>
                      <Input id="lastname" name="lastname" placeholder="Dupont" autoComplete="family-name" className="h-11 rounded-xl border-background/15 bg-background/5 text-background placeholder:text-background/40 focus-visible:border-background/40" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-background/80 text-xs font-medium uppercase tracking-[0.12em]">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="jean@entreprise.fr" autoComplete="email" className="h-11 rounded-xl border-background/15 bg-background/5 text-background placeholder:text-background/40 focus-visible:border-background/40" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-background/80 text-xs font-medium uppercase tracking-[0.12em]">Téléphone <span className="text-background/40 normal-case tracking-normal">(optionnel)</span></Label>
                    <Input id="phone" name="phone" type="tel" placeholder="06 12 34 56 78" autoComplete="tel" className="h-11 rounded-xl border-background/15 bg-background/5 text-background placeholder:text-background/40 focus-visible:border-background/40" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-background/80 text-xs font-medium uppercase tracking-[0.12em]">Votre message</Label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Décrivez votre projet en quelques mots..."
                      className="w-full rounded-xl border border-background/15 bg-background/5 px-3 py-2.5 text-sm leading-relaxed text-background transition-colors placeholder:text-background/40 focus-visible:border-background/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/20"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                    className="group relative mt-2 w-full overflow-hidden rounded-full bg-background py-3.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-background/90"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Envoyer le message
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-foreground/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map / location section */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Localisation</p>
              <h2 className="mt-4 text-balance font-serif text-3xl font-light leading-[1.05] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-5xl">
                Venez nous{' '}
                <em className="font-serif font-semibold italic">rencontrer</em>
              </h2>
            </div>
            <Link
              href={`https://www.google.com/maps?q=${encodeURIComponent(`${street}, ${postalCode} ${city}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 text-sm font-medium text-foreground sm:inline-flex"
            >
              Itinéraire
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-muted sm:aspect-[21/9]">
            <iframe
              title="Carte du bureau"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(`${street}, ${postalCode} ${city}`)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              className="absolute inset-0 h-full w-full grayscale-[0.6] contrast-[1.05] dark:invert dark:hue-rotate-180 dark:grayscale-[0.8]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  )
}
