import { useEffect, useRef } from 'react'
import { useTheme } from '../lib/theme'

const COUNT = 1 / 2600 // stars per square pixel

/** Small repeatable random generator, so the stars stay put when the window is resized. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}
const pick = seeded(77)
const twinkles = Array.from({ length: 16 }, () => ({ left: `${pick() * 100}%`, top: `${pick() * 62}%`, size: 1.5 + pick() * 2, delay: `${-pick() * 6}s` }))

/** Night sky for dark mode: violet to peach, with a star field and a passing meteor. */
export function Sky({ kind }: { kind: 'hero' | 'dusk' | 'stars' }) {
  const theme = useTheme()
  return theme === 'dark' ? <Night kind={kind} /> : null
}

/** `field` spreads its stars evenly from top to bottom, for boxes that would look empty. */
export function Night({ kind }: { kind: 'hero' | 'dusk' | 'stars' | 'field' }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const even = kind === 'field'

  useEffect(() => {
    const canvas = ref.current!
    const draw = () => {
      const { clientWidth: w, clientHeight: h } = canvas
      const ratio = Math.min(devicePixelRatio, 1.5)
      canvas.width = w * ratio
      canvas.height = h * ratio
      const c = canvas.getContext('2d')
      if (!c) return
      c.scale(ratio, ratio)
      const rnd = seeded(4021)
      for (let i = 0; i < Math.min(w * h * COUNT * (even ? 1.7 : 1), 700); i++) {
        const y = rnd() ** (even ? 1 : 1.35) * h
        const bright = rnd()
        c.globalAlpha = (0.25 + bright * 0.7) * (even ? 1 : 1 - (y / h) * 0.6)
        c.fillStyle = bright > 0.7 ? '#ffffff' : bright > 0.35 ? '#cdbcff' : '#f3b6dc'
        const size = 0.8 + bright ** 6 * 1.9
        c.fillRect(rnd() * w, y, size, size)
      }
    }
    // Stars are drawn when the section comes near, not all at page load.
    const ro = new ResizeObserver(draw)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      ro.observe(canvas)
      io.disconnect()
    }, { rootMargin: '400px' })
    io.observe(canvas)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [even])

  return (
    <div aria-hidden="true" className={`sky sky-${kind} pointer-events-none absolute inset-0 overflow-hidden`}>
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      {twinkles.map((t) => (
        <span key={t.left} className="twinkle" style={{ left: t.left, top: even ? `${parseFloat(t.top) * 1.55}%` : t.top, width: t.size, height: t.size, animationDelay: t.delay }} />
      ))}
      {(kind === 'hero' || kind === 'dusk') && <span className="meteor" />}
    </div>
  )
}
