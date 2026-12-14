import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useText } from '../lib/i18n'
import { artUrl } from './Art'
import { Ledge } from './Apple'

const part = (from: number, to: number, p: number) => Math.min(Math.max((p - from) / (to - from), 0), 1)
const soft = (q: number) => q * q * (3 - 2 * q)

/**
 * Newton stands well away from the photo. The falling apple lands in his open hand, he draws back
 * and throws it in a high curve that leaves a dotted trail, and the photo jumps for joy when it lands.
 * Scrolling back up plays it again.
 */
export function Gift({ children }: { children: ReactNode }) {
  const t = useText().about
  const still = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const arm = useRef<HTMLDivElement>(null)
  const sleeve = useRef<HTMLImageElement>(null)
  const hand = useRef<HTMLDivElement>(null)
  const palm = useRef<HTMLElement>(null)
  const trail = useRef<HTMLDivElement>(null)
  const [given, setGiven] = useState(false)

  useEffect(() => {
    const root = box.current
    const ledge = root?.querySelector<HTMLElement>('[data-ledge]')
    if (!root || !ledge) return
    let now = 0
    let from = { x: 0, y: 0 }
    let run: ReturnType<typeof animate> | undefined

    const pose = (p: number) => {
      now = p
      // He draws his arm back like a slingshot, holds it, and flings. Then the arm comes to rest.
      const reach = -0.4 * soft(part(0, 0.22, p)) + 1.4 * part(0.3, 0.37, p) ** 2 - 0.5 * soft(part(0.74, 1, p))
      arm.current!.style.transform = `rotate(${-7 * reach}deg)`
      hand.current!.style.transform = `translateX(${-125 * reach}%)`
      sleeve.current!.style.transform = `scaleX(${1 + 1.136 * reach})`

      const frame = root.getBoundingClientRect()
      const zoom = frame.width / root.offsetWidth || 1
      const hold = palm.current!.getBoundingClientRect()
      const x = (hold.left - frame.left) / zoom
      const y = (hold.top - frame.top) / zoom
      if (p <= 0.36) from = { x, y }
      const photo = root.firstElementChild as HTMLElement
      const size = photo.offsetWidth
      const toX = photo.offsetLeft + size * (document.documentElement.dir === 'rtl' ? 0.2 : 0.8)
      const toY = photo.offsetTop + size - 2
      // One real parabola: it climbs to the top of the photo, just under the text, and comes down on it.
      const top = Math.min(photo.offsetTop + size * 0.03, from.y - size * 0.1)
      const rise = from.y - top
      const peak = Math.sqrt(rise) / (Math.sqrt(rise) + Math.sqrt(toY - top))
      const path = (q: number) => ({ x: from.x + (toX - from.x) * q, y: top + rise * ((q - peak) / peak) ** 2 })
      const fly = part(0.36, 0.72, p)
      const at = fly ? path(fly) : { x, y }
      const hop = part(0.72, 0.82, p)
      ledge.style.left = `${at.x}px`
      ledge.style.top = `${at.y - 4 * hop * (1 - hop) * size * 0.07}px`
      ledge.dataset.grow = String(1 + 0.9 * fly)
      ledge.dataset.turn = String((toX < from.x ? -720 : 720) * fly)
      ;[...trail.current!.children].forEach((dot, n, all) => {
        const q = (n + 1) / (all.length + 1)
        const spot = path(q)
        const { style } = dot as HTMLElement
        style.left = `${spot.x}px`
        style.top = `${spot.y - size * 0.06}px`
        style.opacity = fly > q ? '1' : '0'
      })
    }

    const play = (e: Event) => {
      const held = (e as CustomEvent<boolean>).detail
      run?.stop()
      if (!held) setGiven(false)
      run = animate(now, held ? 1 : 0, {
        duration: held ? 3 * (1 - now) : 0.5,
        ease: 'linear',
        onUpdate: (p) => {
          pose(p)
          if (held && p > 0.72) setGiven(true)
        },
      })
    }

    pose(now)
    const ro = new ResizeObserver(() => pose(now))
    ro.observe(root)
    ledge.addEventListener('apple', play)
    return () => {
      run?.stop()
      ro.disconnect()
      ledge.removeEventListener('apple', play)
    }
  }, [still])

  return (
    <div
      ref={box}
      className="relative pb-5 [--photo:min(23rem,46vw)] [--tall:calc(var(--photo)*0.82)] lg:[--photo:min(26rem,44svh,26vw)]"
    >
      <div className={`relative w-(--photo) ${given ? 'gift-joy' : ''}`}>
        <div aria-hidden="true" className="absolute start-5 top-5 -bottom-5 w-full bg-orange" />
        {children}
        {given && (
          <>
            <span aria-hidden="true" className="gift-sparks absolute bottom-[8%] start-[80%] size-0">
              {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ rotate: `${i * 36 + 10}deg` }} />)}
            </span>
            <p className="gift-words absolute bottom-full start-[4%] mb-[-0.9rem] rounded-2xl border border-[#d9a441] bg-[#fffaf0] px-3.5 py-1.5 text-[0.8125rem] font-semibold whitespace-nowrap text-[#23103f] shadow-[0_10px_24px_rgb(20_5_45/0.35)]">
              {t.thanks}
              <span aria-hidden="true" className="absolute start-8 -bottom-1.5 size-2.5 rotate-45 border-r border-b border-[#d9a441] bg-[#fffaf0]" />
            </p>
          </>
        )}
      </div>

      {/* Sizes below are shares of the 1000 by 1560 picture the three layers were cut from. Arabic mirrors him. */}
      <div className="pointer-events-none absolute bottom-0 end-[calc(var(--tall)*-0.096)] lg:-end-[19%] aspect-[1000/1560] h-(--tall)">
        <div className="relative size-full rtl:-scale-x-100">
          <img src={artUrl('newton-body.webp')} alt={t.newton} width={640} height={998} loading="lazy" decoding="async" className="absolute inset-0 size-full" />
          <div ref={arm} className="absolute inset-0 origin-[65%_30.13%]">
            <img ref={sleeve} src={artUrl('newton-sleeve.webp')} alt="" width={160} height={144} loading="lazy" decoding="async" className="absolute top-[24.04%] left-[45%] h-[14.42%] w-[25%] max-w-none origin-[96%_50%]" />
            <div ref={hand} className="absolute top-[23.4%] left-[32%] h-[8.33%] w-[20%]">
              <img src={artUrl('newton-hand.webp')} alt="" width={128} height={83} loading="lazy" decoding="async" className="size-full max-w-none" />
              <i ref={palm} className="absolute top-[14%] left-[36%] size-0" />
            </div>
          </div>
        </div>
      </div>

      {/* The dots the apple leaves behind, big and small by turns. */}
      <div ref={trail} aria-hidden="true" className="pointer-events-none absolute inset-0">
        {Array.from({ length: 15 }, (_, i) => (
          <i key={i} className={`absolute -translate-1/2 rounded-full bg-[#e3b04b] opacity-0 transition-opacity duration-200 ${['size-1.5', 'size-2', 'size-2.5'][i % 3]}`} />
        ))}
      </div>

      <Ledge size={[1.25, 1.8]} live className="" />
      {still && <img src={artUrl('apple-gold-320.webp')} alt="" width={320} height={320} className="absolute bottom-5 start-[calc(var(--photo)*0.74)] w-[calc(var(--photo)*0.14)]" />}
    </div>
  )
}
