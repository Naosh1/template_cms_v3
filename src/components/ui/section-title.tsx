import { cn } from '@/lib/utils'

type SectionTitleProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

function splitTitle(title: string) {
  const trimmed = title.trim()
  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) return { lead: '', tail: trimmed }
  return { lead: trimmed.slice(0, lastSpace), tail: trimmed.slice(lastSpace + 1) }
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionTitleProps) {
  const { lead, tail } = splitTitle(title)

  return (
    <div
      className={cn(
        'mx-auto max-w-2xl space-y-5',
        align === 'center' && 'text-center',
        className
      )}
    >
      {eyebrow ? (
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance font-serif text-4xl font-light leading-[1] tracking-[-0.025em] text-foreground sm:text-5xl md:text-[3.5rem]">
        {lead}{' '}
        <em className="font-serif font-semibold italic text-foreground/90">{tail}</em>
      </h2>
      {description ? (
        <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}
