import type { Metadata } from 'next'

import { BrandsMarquee } from '@/components/sections/brands-marquee'
import { CtaSection } from '@/components/sections/cta-section'
import { FaqSection } from '@/components/sections/faq-section'
import { HeroSection } from '@/components/sections/hero-section'
import { ServicesPreview } from '@/components/sections/services-preview'
import { StorySection } from '@/components/sections/story-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import {
  faqJsonLd,
  localBusinessJsonLd,
  organizationJsonLd,
  webPageJsonLd,
  webSiteJsonLd,
} from '@/components/seo/json-ld'
import { siteConfig } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const defaultFaqs = [
  {
    question: "Combien de temps prend la réalisation d'un projet ?",
    answer:
      'Le délai dépend de la complexité du projet et du périmètre défini ensemble. En moyenne, comptez 3 à 6 semaines pour un site vitrine, 2 à 4 mois pour un projet plus avancé.',
  },
  {
    question: 'Comment se déroule la collaboration ?',
    answer:
      "Tout commence par un échange pour comprendre vos besoins. Nous établissons ensuite un cahier des charges, puis enchaînons les phases de design, développement et tests avec des points réguliers.",
  },
  {
    question: 'Quel est le budget pour un projet ?',
    answer:
      "Chaque projet est unique, et le budget dépend de vos objectifs, fonctionnalités et délais. Nous proposons un devis détaillé et transparent après une première discussion gratuite.",
  },
  {
    question: 'Proposez-vous un accompagnement après la livraison ?',
    answer:
      "Oui. Nous proposons des contrats de maintenance, de support et d'évolution pour faire vivre votre projet dans la durée.",
  },
  {
    question: 'Travaillez-vous avec des clients dans tous les secteurs ?',
    answer:
      'Absolument. Nous accompagnons aussi bien des artisans que des startups, des PME, des indépendants ou des grandes entreprises.',
  },
  {
    question: 'À qui appartient le site une fois livré ?',
    answer:
      'À vous, à 100 %. Vous récupérez tous les codes sources, accès et contenus. Aucune dépendance technique.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    webSiteJsonLd(),
    organizationJsonLd(),
    localBusinessJsonLd(),
    webPageJsonLd(siteConfig.name, siteConfig.description, '/'),
    faqJsonLd(defaultFaqs),
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <BrandsMarquee />
      <ServicesPreview />
      <FaqSection />
      <StorySection />
      <TestimonialsSection />
      <CtaSection />
    </>
  )
}
