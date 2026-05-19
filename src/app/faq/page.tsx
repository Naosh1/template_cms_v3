import type { Metadata } from 'next'

import { FaqSection } from '@/components/sections/faq-section'
import { PageHero } from '@/components/sections/page-hero'
import {
  breadcrumbJsonLd,
  faqJsonLd,
  webPageJsonLd,
} from '@/components/seo/json-ld'

const description =
  "Toutes les réponses aux questions que l'on nous pose le plus souvent. Délais, méthode, budget, accompagnement : ce qu'il faut savoir avant de démarrer un projet."

export const metadata: Metadata = {
  title: 'FAQ',
  description,
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'Questions fréquentes',
    description,
    url: '/faq',
  },
}

const defaultFaqs = [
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
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    webPageJsonLd('FAQ', description, '/faq'),
    breadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ]),
    faqJsonLd(defaultFaqs),
  ],
}

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="FAQ"
        title="Questions fréquentes"
        description={description}
        image="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80"
        breadcrumb="FAQ"
      />

      <FaqSection />
    </>
  )
}
