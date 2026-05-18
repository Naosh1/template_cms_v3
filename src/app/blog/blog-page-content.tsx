'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Calendar, Search } from 'lucide-react'

interface BlogPost {
  _id: string
  title: string
  slug: string
  excerpt: string
  coverImage: string
  category: string
  tags: string[]
  author: string
  publishedAt: string
}

interface BlogSettings {
  enabled: boolean
  title: string
  description?: string
  eyebrow?: string
  heroImage?: string
  categories?: string[]
}

const ease = [0.22, 1, 0.36, 1] as const

interface Props {
  initialSettings: BlogSettings
  initialPosts: BlogPost[]
}

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

export default function BlogPageContent({ initialSettings, initialPosts }: Props) {
  const [settings] = useState<BlogSettings>(initialSettings)
  const [posts] = useState<BlogPost[]>(initialPosts)
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filteredPosts = useMemo(
    () => (activeCategory === 'all' ? posts : posts.filter((p) => p.category === activeCategory)),
    [activeCategory, posts]
  )
  const featured = filteredPosts[0]
  const rest = filteredPosts.slice(1)

  if (!settings?.enabled) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Le blog n&apos;est pas disponible pour le moment.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Magazine masthead hero */}
      <section className="relative isolate overflow-hidden border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-14 lg:pt-36">
          {/* Top row: issue meta */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground"
          >
            <span>{settings.eyebrow || 'Le Journal'}</span>
            <span className="hidden sm:inline">{new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</span>
            <span>{posts.length} article{posts.length > 1 ? 's' : ''}</span>
          </motion.div>

          {/* Full-width masthead title */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.1 }}
            className="mt-8 text-balance font-serif text-[15vw] font-light leading-[0.85] tracking-[-0.04em] text-foreground sm:text-[12vw] lg:text-[10rem]"
          >
            {(() => {
              const t = settings.title || 'Le Journal'
              const i = t.lastIndexOf(' ')
              return i === -1 ? (
                <em className="font-serif font-semibold italic">{t}</em>
              ) : (
                <>
                  {t.slice(0, i)}{' '}
                  <em className="font-serif font-semibold italic">{t.slice(i + 1)}</em>
                </>
              )
            })()}
          </motion.h1>

          {settings.description && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.25 }}
              className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {settings.description}
            </motion.p>
          )}
        </div>
      </section>

      {/* Sticky category filter bar */}
      {(settings.categories?.length ?? 0) > 0 && (
        <div className="sticky top-[68px] z-30 border-b border-border bg-background/85 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
              <button
                onClick={() => setActiveCategory('all')}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                Tous
              </button>
              {settings.categories?.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors ${
                    activeCategory === cat
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Featured article — full-width editorial */}
      {featured && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <Link href={`/blog/${featured.slug}`} className="group block">
              <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                À la une
              </p>
              <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
                {featured.coverImage && (
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, ease }}
                    className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted"
                  >
                    <Image
                      src={featured.coverImage}
                      alt={featured.title}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      priority
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </motion.div>
                )}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, ease, delay: 0.1 }}
                  className="flex flex-col justify-center"
                >
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    {featured.category && (
                      <span className="font-medium uppercase tracking-[0.15em] text-foreground">
                        {featured.category}
                      </span>
                    )}
                    {featured.publishedAt && (
                      <span className="flex items-center gap-1.5">
                        <Calendar className="size-3" />
                        {formatDate(featured.publishedAt)}
                      </span>
                    )}
                  </div>
                  <motion.h2
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className="mt-5 text-balance font-serif text-4xl font-light leading-[1.02] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-6xl"
                  >
                    {featured.title}
                  </motion.h2>
                  {featured.excerpt && (
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {featured.excerpt}
                    </p>
                  )}
                  <div className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                    Lire l&apos;article
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </motion.div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Rest of posts — varied magazine grid */}
      {rest.length > 0 && (
        <section>
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <p className="mb-10 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Tous les articles · {rest.length}
            </p>

            <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
              {rest.map((post, i) => {
                // Vary aspects to break the grid feeling
                const aspect = i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'
                return (
                  <motion.article
                    key={post._id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.55, ease, delay: (i % 6) * 0.05 }}
                    className={i % 3 === 1 ? 'lg:mt-12' : ''}
                  >
                    <Link href={`/blog/${post.slug}`} className="group block">
                      {post.coverImage ? (
                        <div className={`relative ${aspect} overflow-hidden rounded-2xl bg-muted`}>
                          <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            loading="lazy"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      ) : (
                        <div className={`${aspect} rounded-2xl border border-border bg-muted/40`} />
                      )}
                      <div className="mt-5">
                        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                          {post.category && <span className="text-foreground/80">{post.category}</span>}
                          {post.category && post.publishedAt && <span className="text-muted-foreground/40">·</span>}
                          {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
                        </div>
                        <h3 className="mt-3 font-serif text-2xl font-light leading-snug tracking-[-0.01em] text-foreground sm:text-[1.6rem]">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                            {post.excerpt}
                          </p>
                        )}
                        <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
                          Lire
                          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Empty state */}
      {filteredPosts.length === 0 && (
        <section>
          <div className="mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <Search className="mx-auto mb-4 size-12 text-muted-foreground/20" />
              <p className="text-lg font-medium text-muted-foreground">
                {activeCategory !== 'all'
                  ? `Aucun article dans la catégorie "${activeCategory}"`
                  : 'Aucun article pour le moment.'}
              </p>
              <p className="mt-2 text-sm text-muted-foreground/60">Revenez bientôt !</p>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  )
}
