'use client'

import { useContent } from '@/hooks/use-content'

type Brand = {
  name: string
  /** Tailwind classes applied to the brand label for typographic variety */
  styling?: string
  /** Optional bullet/ornament before the name (e.g. "○", "*") */
  ornament?: string
}

const defaults: { label: string; brands: Brand[] } = {
  label: 'Ils nous font confiance',
  brands: [
    { name: 'venice.', styling: 'font-serif italic font-medium lowercase tracking-tight' },
    { name: 'theo', styling: 'font-serif italic font-light text-[1.6em] lowercase' },
    { name: 'Amsterdam', styling: 'font-medium tracking-tight', ornament: '○' },
    { name: 'MILANO', styling: 'font-bold uppercase tracking-[0.18em] text-[0.85em]', ornament: '◼︎' },
    { name: 'paris', styling: 'font-serif italic font-light lowercase' },
    { name: 'studio nord', styling: 'font-medium tracking-[-0.02em]' },
    { name: 'BERLIN', styling: 'font-bold uppercase tracking-[0.22em] text-[0.85em]' },
    { name: 'lyon.', styling: 'font-serif italic font-light text-[1.4em] lowercase' },
    { name: 'TOKYO', styling: 'font-bold uppercase tracking-[0.2em] text-[0.85em]', ornament: '●' },
    { name: 'atelier', styling: 'font-serif italic font-medium lowercase' },
  ],
}

function BrandsTrack({ brands }: { brands: Brand[] }) {
  return (
    <>
      {brands.map((b, i) => (
        <span
          key={i}
          className="inline-flex shrink-0 items-center gap-2 text-foreground/55 transition-colors hover:text-foreground"
        >
          {b.ornament && <span className="text-[0.7em]" aria-hidden>{b.ornament}</span>}
          <span className={b.styling}>{b.name}</span>
        </span>
      ))}
    </>
  )
}

export function BrandsMarquee() {
  const { data } = useContent('home', { brandsLabel: defaults.label, brands: defaults.brands })
  const label = data.brandsLabel ?? defaults.label
  const brands: Brand[] = data.brands ?? defaults.brands

  return (
    <section className="border-b border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[auto_1fr] lg:gap-12 lg:px-8 lg:py-14">
        <p className="max-w-[160px] text-[13px] leading-snug text-muted-foreground lg:max-w-none lg:self-center">
          {label}
        </p>

        <div className="group relative flex overflow-hidden">
          {/* Edge fades */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-20"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-20"
          />

          <div
            className="flex shrink-0 items-center gap-12 pr-12 text-xl animate-marquee-left group-hover:[animation-play-state:paused] sm:gap-16 sm:pr-16 sm:text-2xl"
            style={{ animationDuration: '40s' }}
          >
            <BrandsTrack brands={brands} />
          </div>
          <div
            aria-hidden
            className="flex shrink-0 items-center gap-12 pr-12 text-xl animate-marquee-left group-hover:[animation-play-state:paused] sm:gap-16 sm:pr-16 sm:text-2xl"
            style={{ animationDuration: '40s' }}
          >
            <BrandsTrack brands={brands} />
          </div>
        </div>
      </div>
    </section>
  )
}
