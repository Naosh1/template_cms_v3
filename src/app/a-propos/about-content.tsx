'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { PageHero } from '@/components/sections/page-hero'
import { CountUp } from '@/components/ui/count-up'
import { useContent } from '@/hooks/use-content'

const ease = [0.22, 1, 0.36, 1] as const

const defaults = {
  hero: {
    eyebrow: 'À propos',
    title: 'Une équipe engagée à vos côtés',
    description:
      "Nous croyons que chaque entreprise mérite une présence en ligne à la hauteur de ses ambitions. Depuis notre création, nous accompagnons artisans, PME et indépendants avec des solutions simples, efficaces et soignées.",
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
  },
  manifesto:
    "Faire bien. Faire utile. Faire durable. Avec le respect du temps que vous nous accordez.",
  method: [
    { title: 'Écouter', description: "On commence par comprendre. Votre métier, vos clients, vos contraintes. Sans présupposés." },
    { title: 'Cadrer', description: 'On définit ensemble un périmètre clair, un calendrier réaliste, et des livrables concrets.' },
    { title: 'Concevoir', description: 'Design, contenu, architecture : on construit la solution avec vous, par itérations.' },
    { title: 'Accompagner', description: "Une fois livré, on reste à vos côtés. Pour faire évoluer, ajuster, et améliorer ce qui doit l'être." },
  ],
  stats: [
    { value: '10+', label: "Années d'expérience" },
    { value: '120', label: 'Projets livrés' },
    { value: '95%', label: 'Clients satisfaits' },
    { value: '24h', label: 'Temps de réponse' },
  ],
  team: [
    {
      src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
      label: 'Atelier',
      description: 'Le lieu de toutes les itérations, où les idées prennent forme et où chaque détail compte.',
    },
    {
      src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      label: 'Équipe',
      description: "Un collectif resserré, complémentaire, et engagé sur la durée à vos côtés.",
    },
    {
      src: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
      label: 'Création',
      description: 'Sessions de design, recherches typographiques, croquis : la genèse de chaque projet.',
    },
    {
      src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80',
      label: 'Studio',
      description: "L'environnement de travail pensé pour la concentration, l'échange et la qualité.",
    },
    {
      src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80',
      label: 'Coulisses',
      description: 'Les moments informels entre deux sprints : pauses café, discussions, partages.',
    },
  ],
}

function Manifesto({ text }: { text: string }) {
  const words = text.split(' ')

  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-muted/30">
      {/* Decorative oversized quote */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, y: 20, rotate: -8 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 1, ease }}
        className="pointer-events-none absolute -left-2 top-12 select-none font-serif text-[14rem] italic leading-none text-foreground/[0.06] sm:text-[20rem] lg:-left-4 lg:top-20 lg:text-[28rem]"
      >
        “
      </motion.span>

      {/* Decorative dotted vertical line */}
      <motion.div
        aria-hidden
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease, delay: 0.2 }}
        style={{ transformOrigin: 'top' }}
        className="absolute left-8 top-16 hidden h-32 w-px bg-gradient-to-b from-foreground/40 to-transparent lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center gap-3"
        >
          <span className="size-1.5 rounded-full bg-foreground" />
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-foreground/80">
            Manifeste
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-foreground/30 to-transparent" />
        </motion.div>

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-120px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
          }}
          className="mt-12 max-w-4xl text-balance font-serif text-4xl font-light leading-[1.2] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[4rem] lg:leading-[1.15]"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 22, filter: 'blur(8px)' },
                show: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { duration: 0.65, ease },
                },
              }}
              className="inline-block whitespace-pre"
            >
              {word}{' '}
            </motion.span>
          ))}
        </motion.p>

        {/* Signature line */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.6, ease, delay: 0.5 + words.length * 0.045 }}
          className="mt-14 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-foreground" />
          <span className="font-serif text-base italic text-foreground/70">
            L&apos;équipe {/* Replace with siteConfig.name if you want brand attribution */}
          </span>
        </motion.div>
      </div>
    </section>
  )
}

function MethodCard({ m, i }: { m: { title: string; description: string }; i: number }) {
  return (
    <li
      className="shrink-0 rounded-3xl border border-border bg-card p-7 sm:p-8"
      style={{ width: 'min(360px, 80vw)' }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-serif text-3xl italic text-muted-foreground">
          {String(i + 1).padStart(2, '0')}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
      </div>
      <h3 className="mt-5 font-serif text-2xl font-light leading-tight tracking-[-0.01em] text-foreground sm:text-3xl">
        {m.title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{m.description}</p>
    </li>
  )
}

function MethodSection({ method }: { method: { title: string; description: string }[] }) {
  return (
    <section className="border-b border-border/60 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease }}
          className="mb-14 max-w-2xl"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Notre méthode</p>
          <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-[1] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[3.5rem]">
            Une approche en{' '}
            <em className="font-serif font-semibold italic">quatre temps</em>
          </h2>
          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            Chaque projet suit la même boussole. Pas de méthode magique : juste de l&apos;écoute, de la rigueur, et beaucoup de respect pour vos contraintes.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease }}
        className="group relative pb-24 lg:pb-32"
      >
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-20" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-20" />

        <div className="flex overflow-hidden">
          <ul
            className="flex shrink-0 items-start gap-5 pr-5 animate-marquee-left group-hover:[animation-play-state:paused]"
            style={{ animationDuration: '45s' }}
          >
            {method.map((m, i) => (
              <MethodCard key={`a-${i}`} m={m} i={i} />
            ))}
          </ul>
          <ul
            aria-hidden
            className="flex shrink-0 items-start gap-5 pr-5 animate-marquee-left group-hover:[animation-play-state:paused]"
            style={{ animationDuration: '45s' }}
          >
            {method.map((m, i) => (
              <MethodCard key={`b-${i}`} m={m} i={i} />
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}

function StatsSection({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section className="border-b border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
              }}
              className="flex flex-col gap-2"
            >
              <span className="font-serif text-4xl font-light leading-none tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
                <CountUp value={s.value} delay={i * 0.1} />
              </span>
              <span className="text-sm uppercase tracking-[0.15em] text-background/70">
                {s.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function TeamCard({ t, i }: { t: { src: string; label: string; description?: string }; i: number }) {
  const heights = ['h-[28rem] sm:h-[32rem]', 'h-[26rem] sm:h-[30rem] mt-10', 'h-[30rem] sm:h-[34rem]', 'h-[27rem] sm:h-[31rem] mt-6']
  const heightClass = heights[i % heights.length]
  return (
    <li className={`shrink-0 ${heightClass}`} style={{ width: 'min(340px, 80vw)' }}>
      <figure className="group relative h-full overflow-hidden rounded-3xl bg-muted shadow-[0_20px_50px_-25px_rgba(0,0,0,0.25)]">
        <Image
          src={t.src}
          alt={t.label}
          fill
          sizes="340px"
          loading={i < 2 ? 'eager' : 'lazy'}
          draggable={false}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-[0.15em] text-neutral-900 shadow-md backdrop-blur-sm">
          {String(i + 1).padStart(2, '0')}
        </span>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent p-5 pt-16">
          <h3 className="font-serif text-2xl font-light italic text-white">{t.label}</h3>
          {t.description && (
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-white/85 line-clamp-2">
              {t.description}
            </p>
          )}
        </div>
      </figure>
    </li>
  )
}

function TeamGrid({ team }: { team: { src: string; label: string; description?: string }[] }) {
  return (
    <section className="border-b border-border/60 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8 lg:pt-32">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">En images</p>
            <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-[1] tracking-[-0.025em] text-foreground sm:text-5xl">
              Notre <em className="font-serif font-semibold italic">quotidien</em>
            </h2>
          </div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            {String(team.length).padStart(2, '0')} instants · défile en continu
          </p>
        </div>
      </div>

      {/* Auto-scrolling marquee (pauses on hover) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease }}
        className="group relative pb-20 lg:pb-28"
      >
        {/* Edge fades */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-20" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-20" />

        <div className="flex overflow-hidden">
          <ul
            className="flex shrink-0 items-start gap-5 pr-5 animate-marquee-left group-hover:[animation-play-state:paused]"
            style={{ animationDuration: '45s' }}
          >
            {team.map((t, i) => (
              <TeamCard key={`a-${i}`} t={t} i={i} />
            ))}
          </ul>
          <ul
            aria-hidden
            className="flex shrink-0 items-start gap-5 pr-5 animate-marquee-left group-hover:[animation-play-state:paused]"
            style={{ animationDuration: '45s' }}
          >
            {team.map((t, i) => (
              <TeamCard key={`b-${i}`} t={t} i={i} />
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}

function AboutCta() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
          className="text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Travaillons ensemble</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-balance font-serif text-5xl font-light leading-[1] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-[4.5rem]">
            Une <em className="font-serif font-semibold italic">idée</em> ? Un{' '}
            <em className="font-serif font-semibold italic">projet</em> ?
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            On en discute autour d&apos;un café (ou par visio). Sans engagement, sans jargon. Juste une vraie conversation.
          </p>
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            className="mt-9 inline-block"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background shadow-sm transition-colors hover:bg-foreground/85"
            >
              <span className="relative z-10 flex items-center gap-2">
                Démarrer une conversation
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function AboutContent() {
  const { data } = useContent('about', defaults)
  const hero = data.hero ?? defaults.hero
  const manifesto = data.manifesto ?? defaults.manifesto
  const method = data.method ?? defaults.method
  const stats = data.stats ?? defaults.stats
  const team = data.team ?? defaults.team

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        image={hero.image}
        breadcrumb="À propos"
      />
      <Manifesto text={manifesto} />
      <MethodSection method={method} />
      <StatsSection stats={stats} />
      <TeamGrid team={team} />
      <AboutCta />
    </>
  )
}
