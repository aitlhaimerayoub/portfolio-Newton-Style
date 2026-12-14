import { useState } from 'react'

export const artUrl = (file: string) => `${import.meta.env.BASE_URL}art/${file}`

type Props = {
  name: string
  widths: number[]
  ratio: number
  sizes: string
  alt: string
  className?: string
  position?: string
  eager?: boolean
}

/** Responsive image: the browser picks the smallest file that fills its slot. */
export function Art({ name, widths, ratio, sizes, alt, className = '', position, eager }: Props) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  const largest = widths[widths.length - 1]
  return (
    <img
      src={artUrl(`${name}-${widths[Math.min(1, widths.length - 1)]}.webp`)}
      srcSet={widths.map((w) => `${artUrl(`${name}-${w}.webp`)} ${w}w`).join(', ')}
      sizes={sizes}
      width={largest}
      height={Math.round(largest / ratio)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  )
}
