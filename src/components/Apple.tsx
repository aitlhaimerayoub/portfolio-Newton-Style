import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { pagePoint, pageTop } from '../lib/scroll'
import { artUrl } from './Art'

/**
 * A place where the falling apple comes to rest: its foot touches this point.
 * `size` is the apple's width in rem, on a phone and on a desktop.
 * A `live` ledge moves by itself: the apple is carried along, stays longer, and tells it with an `apple` event.
 */
export function Ledge({ size, live, className }: { size: [number, number]; live?: boolean; className: string }) {
  return <i aria-hidden="true" data-ledge={size.join()} data-live={live} className={`pointer-events-none absolute block size-0 ${className}`} />
}

type Stop = { el: HTMLElement; x: number; y: number; size: number; at: number; live: boolean; held: boolean }

/** Newton's law, more or less: 0 to 1, faster and faster, then two small bounces. */
function fall(t: number) {
  if (t < 0.72) return (t / 0.72) ** 2
  const hop = (from: number, to: number, high: number) => {
    const q = (t - from) / (to - from)
    return 1 - high * 4 * q * (1 - q)
  }
  return t < 0.9 ? hop(0.72, 0.9, 0.07) : hop(0.9, 1, 0.018)
}

/** The apple leaves Newton's hand with the first scroll and drops from section to section, down to the footer. */
export function Apple({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLImageElement>(null)
  const still = useReducedMotion()

  useEffect(() => {
    const img = ref.current
    if (!img || !ready) return
    let stops: Stop[] = []
    let frame = 0
    let last = ''
    const born = performance.now() + 900

    const measure = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const wide = matchMedia('(min-width: 64rem)').matches
      const framed = matchMedia('(min-width: 64rem) and (min-height: 35rem)').matches
      const end = document.documentElement.scrollHeight - innerHeight
      const all = [...document.querySelectorAll<HTMLElement>('[data-ledge]')]
      let before = -1
      stops = all.map((el, i) => {
        const [small, large] = el.dataset.ledge!.split(',').map(Number)
        const { x, y } = pagePoint(el)
        const scene = el.closest<HTMLElement>('[data-frame]')
        // On a desktop it lands as its scene fills the screen. On a phone, when its ledge is well in view.
        const want = i === 0 ? 0 : i === all.length - 1 ? end : framed && scene ? pageTop(scene) : y - innerHeight * (el.dataset.live ? 0.45 : 0.62)
        before = Math.min(Math.max(want, before + 1), Math.max(end, before + 1))
        return { el, x, y, size: (wide ? large : small) * rem, at: before, live: i === 0 || Boolean(el.dataset.live), held: stops[i]?.held ?? false }
      })
    }

    const draw = () => {
      frame = requestAnimationFrame(draw)
      if (stops.length < 2) return
      const s = scrollY
      let i = stops.length - 2
      while (i > 0 && stops[i].at > s) i--
      const a = stops[i]
      const b = stops[i + 1]
      const way = b.at - a.at
      // It stays on its ledge for a moment, then lets go.
      const hold = i > 0 && a.live ? 0.35 : 0.05
      const t = Math.min(Math.max(((s - a.at) / way - hold) / (1 - hold), 0), 1)
      const e = fall(t)
      // Newton leans with the pointer, grows with the scroll and holds the apple out, so his hand is followed live.
      const place = (p: Stop) => {
        const grow = Number(p.el.dataset.grow ?? 1)
        if (!p.live) return [p.x, p.y, p.size, 0]
        const hand = p.el.getBoundingClientRect()
        return [hand.left, hand.top + s, p.size * grow, Number(p.el.dataset.turn ?? 0)]
      }
      const [ax, ay, from, spin] = place(a)
      const [bx, by, to] = place(b)
      stops.forEach((p, n) => {
        if (n === 0 || !p.live) return
        const held = n <= i || (n === i + 1 && (t > 0.97 || (p.held && t > 0.6)))
        if (held === p.held) return
        p.held = held
        p.el.dispatchEvent(new CustomEvent('apple', { detail: held }))
      })
      const start = ay - a.at
      const finish = by - b.at
      let y: number
      if (way <= innerHeight * 1.25) y = ay + (by - ay) * e - s
      else if (t === 0) y = ay - s
      // A long way down, on a phone: it keeps the visitor company instead of leaving the screen.
      else y = start + (finish - start) * e + (e - t) * innerHeight * 0.5 - 0.05 * way * (1 - e)
      const size = from + (to - from) * e
      y = Math.max(y, Math.min(size + 8, ay - s + (t ? innerHeight : 0)))
      const glide = Math.min(t / 0.9, 1)
      const x = ax + (bx - ax) * glide * glide * (3 - 2 * glide)
      const turn = 360 * glide * (bx < ax ? -1 : 1) + spin
      // First of all it drops from the sky into his hand.
      const landed = fall(Math.min(Math.max((performance.now() - born) / 1100, 0), 1))
      if (s < innerHeight) y -= (1 - landed) * innerHeight * 0.7
      // The picture is 100px wide and scales around its own middle.
      const next = `translate3d(${(x - 50).toFixed(1)}px, ${(y - size / 2 - 50).toFixed(1)}px, 0) rotate(${turn.toFixed(1)}deg) scale(${(size / 100).toFixed(4)})`
      if (next === last) return
      last = next
      img.style.transform = next
      img.style.opacity = '1'
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    addEventListener('resize', measure)
    frame = requestAnimationFrame(draw)
    return () => {
      ro.disconnect()
      removeEventListener('resize', measure)
      cancelAnimationFrame(frame)
    }
  }, [ready, still])

  // With reduced motion the apple simply stays in Newton's hand, drawn by the hero.
  if (still) return null
  return <img ref={ref} src={artUrl('apple-gold-320.webp')} alt="" width={100} height={100} className="apple pointer-events-none fixed top-0 left-0 z-34 size-[100px] max-w-none opacity-0" />
}
