'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import Image from 'next/image'

interface GalleryImage {
  _id: string
  title: string
  description?: string
  imageUrl: string
  category?: string
}

interface GallerySettings {
  enabled: boolean
  title: string
  description?: string
  eyebrow?: string
  heroImage?: string
}

const ease = [0.22, 1, 0.36, 1] as const

interface Props {
  initialSettings: GallerySettings
  initialImages: GalleryImage[]
}

// Aspect ratio variants for masonry feel
const aspects = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-[1/1]', 'aspect-[4/3]', 'aspect-[3/2]']

export default function GalleryContent({ initialSettings, initialImages }: Props) {
  const [settings] = useState<GallerySettings>(initialSettings)
  const [images] = useState<GalleryImage[]>(initialImages)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [activeCat, setActiveCat] = useState<string>('all')

  const categories = useMemo(() => {
    const cats = new Set<string>()
    images.forEach((img) => img.category && cats.add(img.category))
    return Array.from(cats)
  }, [images])

  const filtered = useMemo(
    () => (activeCat === 'all' ? images : images.filter((i) => i.category === activeCat)),
    [activeCat, images]
  )

  if (!settings?.enabled) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">La galerie n&apos;est pas disponible pour le moment.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Editorial side-by-side hero: oversized title + counter */}
      <section className="relative isolate overflow-hidden bg-background">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-3xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                {settings.eyebrow || 'Galerie'}
              </p>
              <h1 className="mt-5 text-balance font-serif text-6xl font-light leading-[0.92] tracking-[-0.025em] text-foreground sm:text-7xl lg:text-[7rem]">
                {(() => {
                  const t = settings.title || 'Nos réalisations'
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
              </h1>
              {settings.description && (
                <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {settings.description}
                </p>
              )}
            </div>

            {/* Counter + filter chips */}
            <div className="flex flex-col gap-5 lg:items-end">
              <div className="text-right">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Projets</p>
                <p className="font-serif text-5xl font-light italic text-foreground sm:text-6xl">
                  {String(images.length).padStart(2, '0')}
                </p>
              </div>
            </div>
          </motion.div>

          {categories.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.15 }}
              className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6 lg:mt-12"
            >
              <button
                onClick={() => setActiveCat('all')}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                  activeCat === 'all'
                    ? 'bg-foreground text-background'
                    : 'border border-border text-foreground hover:bg-muted'
                }`}
              >
                Tous · {images.length}
              </button>
              {categories.map((cat) => {
                const count = images.filter((i) => i.category === cat).length
                const active = activeCat === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                      active
                        ? 'bg-foreground text-background'
                        : 'border border-border text-foreground hover:bg-muted'
                    }`}
                  >
                    {cat} · {count}
                  </button>
                )
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* Masonry-style grid using CSS columns */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          {filtered.length > 0 ? (
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
              {filtered.map((image, i) => {
                const aspect = aspects[i % aspects.length]
                return (
                  <motion.figure
                    key={image._id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, ease, delay: (i % 6) * 0.05 }}
                    onClick={() => setLightboxIndex(i)}
                    className="group mb-5 break-inside-avoid cursor-pointer"
                  >
                    <div className={`relative ${aspect} overflow-hidden rounded-2xl bg-muted`}>
                      <Image
                        src={image.imageUrl}
                        alt={image.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        loading={i < 4 ? 'eager' : 'lazy'}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      {/* Hover overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      {/* Caption */}
                      <figcaption className="pointer-events-none absolute inset-x-5 bottom-5 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        {image.category && (
                          <p className="text-[10px] uppercase tracking-[0.22em] text-white/70">
                            {image.category}
                          </p>
                        )}
                        <h3 className="mt-1 font-serif text-2xl font-light italic text-white">
                          {image.title}
                        </h3>
                      </figcaption>
                      {/* Arrow icon */}
                      <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/90 text-neutral-900 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-12">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </motion.figure>
                )
              })}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
              <p className="text-lg font-medium text-muted-foreground">Aucune image dans cette catégorie.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-[80vh] overflow-hidden rounded-2xl bg-black">
                <img
                  src={filtered[lightboxIndex].imageUrl}
                  alt={filtered[lightboxIndex].title}
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-[80vh] w-full object-contain"
                />
              </div>
              <div className="mt-5 flex items-end justify-between gap-4 px-1">
                <div>
                  {filtered[lightboxIndex].category && (
                    <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">
                      {filtered[lightboxIndex].category}
                    </p>
                  )}
                  <h3 className="mt-1 font-serif text-2xl font-light italic text-white sm:text-3xl">
                    {filtered[lightboxIndex].title}
                  </h3>
                  {filtered[lightboxIndex].description && (
                    <p className="mt-1 max-w-xl text-sm text-white/70">
                      {filtered[lightboxIndex].description}
                    </p>
                  )}
                </div>
                <p className="text-xs text-white/40">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fermer"
                className="absolute -top-12 right-0 grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="size-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
