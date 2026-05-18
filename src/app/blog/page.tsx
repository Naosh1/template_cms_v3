import type { Metadata } from 'next'

import { connectDB } from '@/lib/db'
import { BlogSettings, BlogPost } from '@/models/Blog'
import { visiblePostFilter } from '@/lib/blog-filters'
import { siteConfig } from '@/lib/seo'
import BlogPageContent from './blog-page-content'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  try {
    await connectDB()
    const settings = await BlogSettings.findOne().lean() as any

    const title = settings?.title || 'Blog'
    const description = settings?.description || 'Découvrez nos articles, conseils et actualités.'

    return {
      title,
      description,
      openGraph: {
        type: 'website',
        title,
        description,
        url: `${siteConfig.url}/blog`,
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
        canonical: '/blog',
      },
    }
  } catch {
    return { title: 'Blog' }
  }
}

const defaultSettings = {
  enabled: true,
  title: 'Nos dernières actualités',
  description: 'Retrouvez nos conseils, nos projets récents et les tendances du secteur.',
  eyebrow: 'Le Journal',
  categories: ['Design', 'Stratégie', 'Performance', 'Études de cas'],
}

const today = new Date()
const daysAgo = (n: number) => new Date(today.getTime() - n * 24 * 60 * 60 * 1000).toISOString()

const defaultPosts = [
  {
    _id: 'p1',
    title: 'Pourquoi la lenteur d\'un site coûte plus cher qu\'on ne le pense',
    slug: 'la-lenteur-coute-cher',
    excerpt:
      "Un site qui met 4 secondes à charger perd 53 % de ses visiteurs. On décortique le vrai coût d'une mauvaise performance, et comment l'inverser sans tout refondre.",
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
    category: 'Performance',
    tags: ['vitesse', 'conversion', 'seo'],
    author: 'Camille R.',
    publishedAt: daysAgo(2),
  },
  {
    _id: 'p2',
    title: 'Le typographique italique au service de la marque',
    slug: 'italique-marque',
    excerpt:
      "L'italique ne sert pas qu'à citer. Bien employé, il devient un véritable accent de marque, un geste éditorial fort qui distingue.",
    coverImage: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1600&q=80',
    category: 'Design',
    tags: ['typographie', 'identité'],
    author: 'Léa M.',
    publishedAt: daysAgo(9),
  },
  {
    _id: 'p3',
    title: 'Refonte du site Maison Atelier : retour d\'expérience',
    slug: 'cas-maison-atelier',
    excerpt:
      "+184 % de demandes de devis en trois mois. Comment une refonte centrée sur la clarté a transformé une activité artisanale en référence locale.",
    coverImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=80',
    category: 'Études de cas',
    tags: ['client', 'résultats'],
    author: 'Thomas G.',
    publishedAt: daysAgo(16),
  },
  {
    _id: 'p4',
    title: 'SEO 2026 : ce qui change vraiment (et ce qui reste)',
    slug: 'seo-2026',
    excerpt:
      "L'IA bouleverse la recherche, mais les fondamentaux tiennent : structure claire, contenu utile, expérience rapide. On fait le tri.",
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
    category: 'Stratégie',
    tags: ['seo', 'tendances'],
    author: 'Camille R.',
    publishedAt: daysAgo(24),
  },
  {
    _id: 'p5',
    title: 'Pourquoi nous écrivons nos cahiers des charges en deux pages',
    slug: 'cahier-des-charges-deux-pages',
    excerpt:
      "Un bon brief tient sur deux pages. Au-delà, c'est qu'on n'a pas tranché. Notre méthode pour cadrer un projet sans s'enliser dans la documentation.",
    coverImage: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80',
    category: 'Stratégie',
    tags: ['méthode', 'cadrage'],
    author: 'Léa M.',
    publishedAt: daysAgo(31),
  },
  {
    _id: 'p6',
    title: 'Le retour du minimalisme — vraiment minimal cette fois',
    slug: 'retour-minimalisme',
    excerpt:
      "Après une décennie de gradients et d'effets, le web revient à l'essentiel : typographie forte, contraste, hiérarchie. Et ça fait du bien.",
    coverImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80',
    category: 'Design',
    tags: ['tendances', 'web'],
    author: 'Thomas G.',
    publishedAt: daysAgo(40),
  },
  {
    _id: 'p7',
    title: 'Mesurer ce qui compte, pas ce qui flatte',
    slug: 'mesurer-ce-qui-compte',
    excerpt:
      "Trafic, impressions, vues : faciles à exhiber, durs à monétiser. Les vrais indicateurs de santé d'un site web tiennent en cinq lignes.",
    coverImage: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=1600&q=80',
    category: 'Performance',
    tags: ['analytics', 'kpis'],
    author: 'Camille R.',
    publishedAt: daysAgo(48),
  },
]

export default async function BlogPage() {
  let settings: any = defaultSettings
  let posts: any[] = []
  let jsonLd = null

  try {
    await connectDB()
    const [settingsDoc, postsDocs] = await Promise.all([
      BlogSettings.findOne().lean(),
      BlogPost.find(visiblePostFilter())
        .sort({ publishedAt: -1, createdAt: -1 })
        .select('title slug excerpt coverImage category tags author publishedAt')
        .limit(50)
        .lean(),
    ])

    if (settingsDoc) settings = settingsDoc
    posts = (postsDocs as any[]).map((p) => ({
      ...p,
      _id: String(p._id),
      publishedAt: p.publishedAt ? new Date(p.publishedAt).toISOString() : null,
    }))

    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: settings?.title || 'Blog',
      description: settings?.description || 'Nos dernières actualités',
      url: `${siteConfig.url}/blog`,
      publisher: {
        '@type': 'Organization',
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: posts.slice(0, 20).map((post, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${siteConfig.url}/blog/${post.slug}`,
          name: post.title,
        })),
      },
    }
  } catch {
    // Fallback gracieux : la page rend avec settings par défaut et liste vide
  }

  if (posts.length === 0) {
    posts = defaultPosts
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <BlogPageContent initialSettings={settings as any} initialPosts={posts as any} />
    </>
  )
}
