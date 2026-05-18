import type { Metadata } from 'next'

import { connectDB } from '@/lib/db'
import { GallerySettings, GalleryImage } from '@/models/Gallery'
import { siteConfig } from '@/lib/seo'
import GalleryContent from './gallery-content'

export const revalidate = 3600

const defaultSettings = {
  enabled: true,
  title: 'Nos réalisations',
  description: 'Découvrez nos projets récents et laissez-vous inspirer par notre savoir-faire.',
  eyebrow: 'Galerie',
}

const defaultImages = [
  { _id: 'g1', title: 'Maison Atelier', description: 'Identité visuelle et site vitrine pour un atelier de céramique.', imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80', category: 'Branding' },
  { _id: 'g2', title: 'Café Nord', description: 'Refonte complète et carte digitale interactive.', imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80', category: 'Restaurant' },
  { _id: 'g3', title: 'Studio Lumière', description: 'Portfolio photo immersif et booking en ligne.', imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80', category: 'Portfolio' },
  { _id: 'g4', title: 'Bureau Vingtième', description: 'Site corporate pour un cabinet d\'architectes.', imageUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80', category: 'Architecture' },
  { _id: 'g5', title: 'Linea SaaS', description: 'Landing page et tableau de bord pour une startup.', imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80', category: 'SaaS' },
  { _id: 'g6', title: 'Floraison', description: 'E-commerce de fleurs avec abonnement.', imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80', category: 'E-commerce' },
  { _id: 'g7', title: 'Maison Roux', description: 'Image de marque pour une maison de couture.', imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80', category: 'Branding' },
  { _id: 'g8', title: 'Atelier Mécanique', description: 'Site institutionnel pour un garage de prestige.', imageUrl: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80', category: 'Corporate' },
  { _id: 'g9', title: 'Hôtel Pacifique', description: 'Site de réservation avec galerie immersive.', imageUrl: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=1200&q=80', category: 'Hôtellerie' },
  { _id: 'g10', title: 'Boutique Origine', description: 'E-shop éthique avec storytelling.', imageUrl: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80', category: 'E-commerce' },
  { _id: 'g11', title: 'Galerie Verticale', description: 'Site portfolio pour une galerie d\'art.', imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80', category: 'Portfolio' },
  { _id: 'g12', title: 'Maison Eden', description: 'Application interne pour la gestion d\'un domaine.', imageUrl: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80', category: 'Application' },
]

export async function generateMetadata(): Promise<Metadata> {
  try {
    await connectDB()
    const settings = (await GallerySettings.findOne().lean()) as any

    const title = settings?.title || defaultSettings.title
    const description = settings?.description || defaultSettings.description

    return {
      title,
      description,
      openGraph: {
        type: 'website',
        title,
        description,
        url: `${siteConfig.url}/gallery`,
        siteName: siteConfig.name,
        locale: siteConfig.locale,
        images: settings?.heroImage ? [{ url: settings.heroImage }] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: settings?.heroImage ? [settings.heroImage] : [],
      },
      alternates: {
        canonical: '/gallery',
      },
    }
  } catch {
    return { title: defaultSettings.title }
  }
}

export default async function GalleryPage() {
  let settings: any = defaultSettings
  let images: any[] = []

  try {
    await connectDB()
    const [settingsDoc, imagesDocs] = await Promise.all([
      GallerySettings.findOne().lean(),
      GalleryImage.find({ active: true })
        .sort({ order: 1 })
        .select('title description imageUrl category')
        .limit(60)
        .lean(),
    ])

    if (settingsDoc) settings = settingsDoc
    images = (imagesDocs as any[]).map((img) => ({
      ...img,
      _id: String(img._id),
    }))
  } catch {
    // Fallback gracieux
  }

  if (images.length === 0) {
    images = defaultImages
  }

  return <GalleryContent initialSettings={settings as any} initialImages={images as any} />
}
