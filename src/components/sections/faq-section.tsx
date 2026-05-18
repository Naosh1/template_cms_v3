'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

import { useContent } from '@/hooks/use-content'

const ease = [0.22, 1, 0.36, 1] as const

const defaults = {
  eyebrow: 'FAQ',
  title: 'Vos questions, nos réponses',
  description:
    "Toutes les réponses aux questions que l'on nous pose le plus souvent.",
  image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
  items: [
    {
      question: "Combien de temps prend la réalisation d'un projet ?",
      answer:
        "Le délai dépend de la complexité du projet et du périmètre défini ensemble. En moyenne, comptez 3 à 6 semaines pour un site vitrine, 2 à 4 mois pour un projet plus avancé.",
    },
    {
      question: 'Comment se déroule la collaboration ?',
      answer:
        "Tout commence par un échange pour comprendre vos besoins. Nous établissons ensuite un cahier des charges, puis enchaînons les phases de design, développement et tests avec des points réguliers.",
    },
    {
      question: 'Quel est le budget pour un projet ?',
      answer:
        "Chaque projet est unique, et le budget dépend de vos objectifs, fonctionnalités et délais. Nous proposons un devis détaillé après une première discussion gratuite.",
    },
    {
      question: 'Proposez-vous un accompagnement après la livraison ?',
      answer:
        "Oui. Nous proposons des contrats de maintenance, de support et d'évolution pour faire vivre votre projet dans la durée.",
    },
    {
      question: 'Travaillez-vous avec des clients dans tous les secteurs ?',
      answer:
        "Absolument. Nous accompagnons artisans, startups, PME, indépendants et grandes entreprises avec la même exigence.",
    },
    {
      question: 'À qui appartient le site une fois livré ?',
      answer:
        "À vous, à 100 %. Vous récupérez tous les codes sources, accès et contenus. Aucune dépendance technique.",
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
  const image = faq.image ?? defaults.image

  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="border-b border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
          className="overflow-hidden rounded-3xl border border-border bg-background shadow-[0_30px_60px_-25px_rgba(0,0,0,0.12)]"
        >
          <div className="grid lg:grid-cols-[1fr_1.3fr]">
            {/* Left: image side — fills column completely */}
            <div className="relative hidden min-h-[600px] bg-muted/60 lg:block">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>

            {/* Right: content + FAQ list */}
            <div className="flex flex-col p-8 sm:p-10 lg:p-12">
              <span className="inline-flex w-fit items-center rounded-full bg-foreground/5 px-3.5 py-1.5 text-[12px] font-medium text-foreground">
                {faq.eyebrow ?? defaults.eyebrow}
              </span>

              <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-[1.02] tracking-[-0.025em] text-foreground sm:text-5xl">
                {lead}{' '}
                <em className="font-serif font-semibold italic text-foreground/90">{tail}</em>
              </h2>

              <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
                {faq.description ?? defaults.description}
              </p>

              {/* FAQ list — subgrid for perfect alignment */}
              <ul className="mt-8 grid grid-cols-[2.5rem_1fr_2.5rem] gap-x-4 border-t border-border sm:grid-cols-[3rem_1fr_3rem] sm:gap-x-5">
              {items.map((item, i) => {
                const isOpen = openIndex === i
                const num = String(i + 1).padStart(2, '0')
                return (
                  <li
                    key={i}
                    className="col-span-3 grid grid-cols-subgrid border-b border-border"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="group col-span-3 grid grid-cols-subgrid items-start py-5 text-left transition-colors sm:py-6"
                    >
                      <span
                        className={`pt-[5px] font-serif text-base italic leading-none transition-colors sm:pt-[6px] sm:text-lg ${
                          isOpen ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground/70'
                        }`}
                      >
                        {num}
                      </span>

                      <motion.span
                        animate={{ x: isOpen ? 4 : 0 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                        className="block font-serif text-lg font-light leading-snug tracking-[-0.01em] text-foreground sm:text-xl"
                      >
                        {item.question}
                      </motion.span>

                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                        className={`mt-[-2px] grid size-8 shrink-0 place-items-center justify-self-end rounded-full border transition-colors sm:size-9 ${
                          isOpen
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border bg-background text-foreground group-hover:border-foreground'
                        }`}
                        aria-hidden
                      >
                        <Plus className="size-3.5" strokeWidth={2} />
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
                            height: { duration: 0.35, ease },
                            opacity: { duration: 0.25, ease, delay: 0.05 },
                          }}
                          className="col-span-2 col-start-2 overflow-hidden"
                        >
                          <p className="max-w-xl pb-6 pr-4 text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
