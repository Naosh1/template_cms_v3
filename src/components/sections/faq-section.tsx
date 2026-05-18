'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { FloatingShapes } from '@/components/ui/floating-shapes'
import { useContent } from '@/hooks/use-content'

const ease = [0.22, 1, 0.36, 1] as const

const defaults = {
  eyebrow: 'FAQ',
  title: 'Vos questions, nos réponses',
  description:
    "Toutes les réponses aux questions que l'on nous pose le plus souvent. Une autre question ? Notre équipe est là pour vous répondre.",
  items: [
    {
      question: "Combien de temps prend la réalisation d'un projet ?",
      answer:
        "Le délai dépend de la complexité du projet et du périmètre défini ensemble. En moyenne, comptez 3 à 6 semaines pour un site vitrine, 2 à 4 mois pour un projet plus avancé. Nous fixons un calendrier clair dès la phase de cadrage.",
    },
    {
      question: 'Comment se déroule la collaboration ?',
      answer:
        "Tout commence par un échange pour comprendre vos besoins. Nous établissons ensuite un cahier des charges, puis enchaînons les phases de design, développement et tests avec des points réguliers. Vous validez chaque étape avant de passer à la suivante.",
    },
    {
      question: 'Quel est le budget pour un projet ?',
      answer:
        "Chaque projet est unique, et le budget dépend de vos objectifs, fonctionnalités et délais. Nous proposons un devis détaillé et transparent après une première discussion gratuite. Plusieurs formules sont possibles pour s'adapter à votre situation.",
    },
    {
      question: 'Proposez-vous un accompagnement après la livraison ?',
      answer:
        "Oui. Nous proposons des contrats de maintenance, de support et d'évolution pour faire vivre votre projet dans la durée : mises à jour, optimisations, ajouts de fonctionnalités, conseils stratégiques.",
    },
    {
      question: 'Travaillez-vous avec des clients dans tous les secteurs ?',
      answer:
        "Absolument. Nous accompagnons aussi bien des artisans que des startups, des PME, des indépendants ou des grandes entreprises. Chaque projet est traité avec la même exigence, quel que soit le secteur d'activité.",
    },
    {
      question: 'À qui appartient le site une fois livré ?',
      answer:
        "À vous, à 100 %. Vous récupérez tous les codes sources, accès et contenus. Aucune dépendance technique : vous restez maître de votre projet.",
    },
  ],
}

function splitTitle(title: string) {
  const trimmed = title.trim()
  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) return { lead: '', tail: trimmed }
  return { lead: trimmed.slice(0, lastSpace), tail: trimmed.slice(lastSpace + 1) }
}

export function FaqSection() {
  const { data } = useContent('home', { faq: defaults })
  const faq = data.faq ?? defaults
  const items: { question: string; answer: string }[] = faq.items ?? defaults.items
  const { lead, tail } = splitTitle(faq.title ?? defaults.title)

  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="relative isolate overflow-hidden border-b border-border/60 bg-muted/30">
      <FloatingShapes variant="default" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          {/* Left: heading + CTA (sticky on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              {faq.eyebrow ?? defaults.eyebrow}
            </p>

            <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-[1] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[3.5rem]">
              {lead}{' '}
              <em className="font-serif font-semibold italic text-foreground/90">{tail}</em>
            </h2>

            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
              {faq.description ?? defaults.description}
            </p>

            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="mt-8 w-fit"
            >
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background shadow-sm transition-colors hover:bg-foreground/85"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Poser une question
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: accordion list */}
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
            }}
            className="border-t border-border"
          >
            {items.map((item, i) => {
              const isOpen = openIndex === i
              const num = String(i + 1).padStart(2, '0')
              return (
                <motion.li
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                  }}
                  className="border-b border-border"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="group flex w-full items-center gap-5 py-6 text-left transition-colors sm:py-7"
                  >
                    {/* Number */}
                    <span
                      className={`font-serif text-base italic transition-colors ${
                        isOpen ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground/70'
                      }`}
                    >
                      {num}
                    </span>

                    {/* Question */}
                    <motion.span
                      animate={{ x: isOpen ? 4 : 0 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                      className="flex-1 font-serif text-xl font-light leading-snug tracking-[-0.01em] text-foreground sm:text-[1.6rem]"
                    >
                      {item.question}
                    </motion.span>

                    {/* Plus / Cross icon */}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border bg-background text-foreground group-hover:border-foreground'
                      }`}
                      aria-hidden
                    >
                      <Plus className="size-4" strokeWidth={2} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.4, ease },
                          opacity: { duration: 0.3, ease, delay: 0.05 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="ml-10 max-w-2xl pb-7 pr-12 sm:ml-12">
                          <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
