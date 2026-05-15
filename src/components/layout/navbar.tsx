'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

import { Logo } from '@/components/layout/logo'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { cn } from '@/lib/utils'

interface NavLink {
  to: string
  label: string
}

const defaultLinks: NavLink[] = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Galerie' },
  { to: '/blog', label: 'Blog' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [links, setLinks] = useState<NavLink[]>(defaultLinks)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const checkFeatures = async () => {
      try {
        const [galleryRes, blogRes] = await Promise.all([
          fetch('/api/gallery/settings'),
          fetch('/api/blog/settings'),
        ])
        const gallery = await galleryRes.json()
        const blog = await blogRes.json()

        const dynamicLinks: NavLink[] = [
          { to: '/', label: 'Accueil' },
          { to: '/a-propos', label: 'À propos' },
          { to: '/services', label: 'Services' },
        ]

        if (gallery?.enabled !== false) dynamicLinks.push({ to: '/gallery', label: 'Galerie' })
        if (blog?.enabled !== false) dynamicLinks.push({ to: '/blog', label: 'Blog' })

        setLinks(dynamicLinks)
      } catch {
        // fallback to defaults
      }
    }

    checkFeatures()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled
          ? 'border-b border-border/60 bg-background/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
        <Logo />

        <nav
          className="relative hidden items-center gap-1 lg:flex"
          aria-label="Navigation principale"
          onMouseLeave={() => setHovered(null)}
        >
          {links.map((l) => {
            const isActive = pathname === l.to
            const isHovered = hovered === l.to
            return (
              <Link
                key={l.to}
                href={l.to}
                onMouseEnter={() => setHovered(l.to)}
                className={cn(
                  'group relative rounded-full px-4 py-2 text-[14px] transition-colors focus-visible:outline-none',
                  isActive ? 'text-foreground' : 'text-foreground/70 hover:text-foreground'
                )}
              >
                {/* Sliding hover pill background */}
                {isHovered && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-foreground/5"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    aria-hidden
                  />
                )}

                <span className="relative flex items-center gap-1.5">
                  {/* Active dot indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="size-1 rounded-full bg-foreground"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      aria-hidden
                    />
                  )}
                  <span className={cn(isActive && 'font-medium')}>{l.label}</span>
                </span>

                {/* Underline animation on hover (when not active) */}
                {!isActive && (
                  <span
                    aria-hidden
                    className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground/40 transition-transform duration-300 group-hover:scale-x-100"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <motion.div
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            className="hidden sm:inline-flex"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-foreground px-5 py-2.5 text-[13px] font-medium text-background shadow-sm transition-colors hover:bg-foreground/85"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Nous contacter
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              {/* Shine sweep on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
            </Link>
          </motion.div>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full text-foreground transition-colors hover:bg-foreground/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mb-2 overflow-hidden rounded-2xl border border-border/60 bg-background/95 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-0.5 p-3">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.05 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={l.to}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted',
                      pathname === l.to
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground'
                    )}
                    onClick={() => setOpen(false)}
                  >
                    <span>{l.label}</span>
                    {pathname === l.to && <span className="size-1.5 rounded-full bg-foreground" aria-hidden />}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-2 border-t border-border/60 pt-3">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-3 text-center text-sm font-medium text-background"
                >
                  Nous contacter
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
