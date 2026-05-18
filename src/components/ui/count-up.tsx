'use client'

import { animate, useInView } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'

type CountUpProps = {
  value: string
  delay?: number
  duration?: number
}

/**
 * Animated number counter that triggers on first scroll into view.
 * Parses values like "120", "95%", "24h", "10+", "4.9/5".
 */
export function CountUp({ value, delay = 0, duration = 1.8 }: CountUpProps) {
  // Memoize parsing so refs are stable across renders
  const parsed = useMemo(() => {
    const m = value.match(/^(-?\d+(?:[.,]\d+)?)(.*)$/)
    if (!m) return null
    const targetStr = m[1].replace(',', '.')
    return {
      target: parseFloat(targetStr),
      suffix: m[2],
      decimals: (targetStr.split('.')[1] ?? '').length,
    }
  }, [value])

  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [display, setDisplay] = useState(
    parsed ? (0).toFixed(parsed.decimals) + parsed.suffix : value
  )

  useEffect(() => {
    if (!inView || !parsed) return
    const { target, suffix, decimals } = parsed
    const controls = animate(0, target, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        const formatted =
          decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString()
        setDisplay(formatted + suffix)
      },
    })
    return () => controls.stop()
  }, [inView, parsed, delay, duration])

  if (!parsed) return <span ref={ref}>{value}</span>

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  )
}
