import { useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useText } from '../lib/i18n'

const ROUTE = 'M130 325C300 120 610 40 870 105'
const TRAVEL = 3600
const REST = 1500
const SAMPLES = 26

/** Two-armed spiral of dots, split into three layers by size. */
function spiral(seed: number) {
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const layers = ['', '', '']
  for (let i = 0; i < 620; i++) {
    const t = rnd() ** 0.7
    const angle = t * 7.4 + (i % 2) * Math.PI + (rnd() - 0.5) * (1.3 - t * 0.6)
    const r = 4 + t * 92 + (rnd() - 0.5) * 12
    layers[i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0] += `M${(100 + Math.cos(angle) * r).toFixed(1)} ${(100 + Math.sin(angle) * r).toFixed(1)}h0`
  }
  return layers
}
const galaxies = [
  { name: 'from', arms: spiral(911), at: { left: '13%', top: '75.6%' }, tint: 'var(--color-orange)', tilt: 'rotate(-24deg) scaleY(0.55)' },
  { name: 'to', arms: spiral(4242), at: { left: '87%', top: '24.4%' }, tint: '#c79bff', tilt: 'rotate(18deg) scaleY(0.6)' },
]

/** A meteor leaving the Marrakech galaxy and landing in the Chelyabinsk one, again and again. */
export function MeteorMap() {
  const t = useText().studies
  const box = useRef<HTMLDivElement>(null)
  const route = useRef<SVGPathElement>(null)
  const tail = useRef<SVGPathElement>(null)
  const fade = useRef<SVGLinearGradientElement>(null)
  const head = useRef<SVGGElement>(null)
  const flash = useRef<SVGCircleElement>(null)
  const seen = useInView(box, { amount: 0.2 })
  const still = useReducedMotion()

  useEffect(() => {
    const path = route.current
    if (!path || !seen) return
    const total = path.getTotalLength()
    const point = (v: number) => path.getPointAtLength(Math.min(Math.max(v, 0), 1) * total)

    const draw = (p: number) => {
      const start = Math.max(p - 0.34 * Math.sin(Math.PI * Math.min(p + 0.12, 1)) - 0.02, 0)
      const left: string[] = []
      const right: string[] = []
      for (let i = 0; i <= SAMPLES; i++) {
        const v = start + ((p - start) * i) / SAMPLES
        const a = point(v)
        const b = point(v + 0.004)
        const c = point(v - 0.004)
        const len = Math.hypot(b.x - c.x, b.y - c.y) || 1
        const half = (i / SAMPLES) ** 1.5 * 6.5
        const nx = (-(b.y - c.y) / len) * half
        const ny = ((b.x - c.x) / len) * half
        left.push(`${(a.x + nx).toFixed(1)} ${(a.y + ny).toFixed(1)}`)
        right.unshift(`${(a.x - nx).toFixed(1)} ${(a.y - ny).toFixed(1)}`)
      }
      tail.current!.setAttribute('d', `M${left.join('L')}L${right.join('L')}Z`)
      const s = point(start)
      const e = point(p)
      const g = fade.current!
      g.setAttribute('x1', `${s.x}`)
      g.setAttribute('y1', `${s.y}`)
      g.setAttribute('x2', `${e.x}`)
      g.setAttribute('y2', `${e.y}`)
      head.current!.setAttribute('transform', `translate(${e.x} ${e.y})`)
    }

    if (still) {
      draw(0.62)
      return
    }
    let frame = 0
    let began = 0
    const tick = (now: number) => {
      began ||= now
      const t = (now - began) % (TRAVEL + REST)
      const flying = t < TRAVEL
      const n = Math.min(t / TRAVEL, 1)
      const visible = flying ? `${Math.min(n * 9, (1 - n) * 14, 1)}` : '0'
      if (flying) draw(n < 0.5 ? 2 * n * n : 1 - (-2 * n + 2) ** 2 / 2)
      tail.current!.style.opacity = visible
      head.current!.style.opacity = visible
      // Ring of light where it lands.
      const hit = Math.min(Math.max((t - TRAVEL * 0.95) / 1200, 0), 1)
      flash.current!.setAttribute('r', `${8 + hit * 95}`)
      flash.current!.style.opacity = hit > 0 && hit < 1 ? `${(1 - hit) * 0.8}` : '0'
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, still])

  return (
    <div ref={box} dir="ltr" className="relative mt-8 aspect-[1000/430] w-full lg:mt-0" role="img" aria-label={t.mapAlt}>
      {galaxies.map((g) => (
        <div key={g.name} className="absolute w-[25%] -translate-x-1/2 -translate-y-1/2" style={g.at}>
          <div style={{ transform: g.tilt }}>
            <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(closest-side, ${g.tint}, transparent)`, opacity: 0.4 }} />
            <svg viewBox="0 0 200 200" className={`galaxy relative block w-full ${seen ? '' : '[animation-play-state:paused]'}`} fill="none" strokeLinecap="round">
              <path d={g.arms[0]} stroke={g.tint} strokeWidth={1.5} opacity={0.85} />
              <path d={g.arms[1]} stroke="var(--color-milk)" strokeWidth={1.7} opacity={0.85} />
              <path d={g.arms[2]} stroke="#fff" strokeWidth={2.7} />
              <circle cx={100} cy={100} r={7} fill="#fff" />
            </svg>
          </div>
        </div>
      ))}
      <svg viewBox="0 0 1000 430" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient ref={fade} id="tail" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#c79bff" stopOpacity={0} />
            <stop offset="0.65" stopColor="var(--color-orange)" stopOpacity={0.75} />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.25" stopColor="var(--color-orange)" stopOpacity={0.8} />
            <stop offset="1" stopColor="var(--color-orange)" stopOpacity={0} />
          </radialGradient>
        </defs>
        <path ref={route} d={ROUTE} fill="none" stroke="var(--color-milk)" strokeOpacity={0.28} strokeWidth={1.5} strokeDasharray="1 9" strokeLinecap="round" />
        <circle ref={flash} cx={870} cy={105} r={0} fill="none" stroke="#fff" strokeWidth={2} opacity={0} />
        <path ref={tail} fill="url(#tail)" />
        <g ref={head}>
          <circle r={30} fill="url(#glow)" />
          <circle r={7} fill="#fff" />
        </g>
      </svg>
      <p className="note absolute top-[101%] left-0"><bdi>{t.from}</bdi></p>
      <p className="note absolute top-[50%] right-0 text-right"><bdi>{t.to}</bdi></p>
    </div>
  )
}
