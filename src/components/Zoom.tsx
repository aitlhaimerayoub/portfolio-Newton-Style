import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { useTheme } from '../lib/theme'
import { Halftone } from './Halftone'

/**
 * One section as a sheet in front of a camera. It zooms in while it rises over the sheet before it,
 * and zooms out, dimmed, while the next one rises over it. With a `color`, its backdrop stays full
 * width behind the zoom and starts with a halftone edge. Without one it rises as a bare card.
 * In dark mode sheets are clear, over one sky, so the sheet that leaves must not slide under the next.
 */
export function Sheet({ children, index, color, last }: { children: ReactNode; index: number; color?: string; last?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const { scrollYProgress: leave } = useScroll({ target: ref, offset: ['end end', 'end start'] })
  const clear = useTheme() === 'dark'
  const comes = !still && index > 0
  const goes = !still && !last
  const grow = useTransform(enter, [0, 1], comes ? [0.74, 1] : [1, 1])
  const shrink = useTransform(leave, [0, 1], goes ? [1, 0.7] : [1, 1])
  const y = useTransform(leave, (b) => (goes && !clear && b > 0 ? `${b * 24}svh` : '0svh'))
  const opacity = useTransform(leave, [0.15, 1], goes ? [1, 0.25] : [1, 1])
  // Sections are taller than the screen, so each zoom is centred on the edge you can see.
  return (
    <div ref={ref} className="relative" style={{ zIndex: index + 1 }}>
      <motion.div className="origin-bottom" style={{ scale: shrink, y, opacity }}>
        {color && !clear && <Halftone color={color} />}
        <div style={{ backgroundColor: clear ? undefined : color }}>
          <motion.div className="origin-top" style={{ scale: grow }}>{children}</motion.div>
        </div>
      </motion.div>
    </div>
  )
}

/** Zooms one element in as it comes up the screen, and out again as it leaves through the top. */
export function Zoom({ children, className, from = 0.72, to = 0.84, rise = 70 }: { children: ReactNode; className?: string; from?: number; to?: number; rise?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const points = [0, 0.4, 0.6, 1]
  const scale = useTransform(scrollYProgress, points, still ? [1, 1, 1, 1] : [from, 1, 1, to])
  const y = useTransform(scrollYProgress, points, still ? [0, 0, 0, 0] : [rise, 0, 0, -rise])
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y }} className="will-change-transform">{children}</motion.div>
    </div>
  )
}
