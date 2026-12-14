import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef, type ReactNode } from 'react'

const silk = [0.16, 1, 0.3, 1] as const

/** Headline whose lines rise out of a mask, one after another. */
export function Lines({ lines, as = 'h2', className, delay = 0, play, dir }: { lines: ReactNode[]; as?: 'h1' | 'h2' | 'h3'; className?: string; dir?: 'ltr'; delay?: number; play?: boolean }) {
  const Tag = motion[as]
  const trigger = play === undefined ? { whileInView: 'in', viewport: { once: true, amount: 0.3 } } : { animate: play ? 'in' : 'out' }
  return (
    <Tag dir={dir} className={`grid ${className ?? ''}`} initial="out" {...trigger} transition={{ staggerChildren: 0.11, delayChildren: delay }}>
      {lines.map((line, i) => (
        <span key={i} className="-mx-[0.08em] -mt-[0.14em] -mb-[0.2em] overflow-hidden px-[0.08em] pt-[0.14em] pb-[0.2em]">
          <motion.span className="block origin-bottom-left" variants={{ out: { y: '118%', rotate: 3 }, in: { y: 0, rotate: 0 } }} transition={{ duration: 1.25, ease: silk }}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function Fade({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, ease: silk, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Paragraph that inks itself in word by word as it is scrolled through. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.5'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {still ? text : words.map((w, i) => <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 2) / words.length}>{w}</Word>)}
    </p>
  )
}

function Word({ children, progress, from, to }: { children: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, Math.min(to, 1)], [0.5, 1])
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>
}

/** Moves its content against the scroll. Distance is in pixels. */
export function Parallax({ children, className, by = 80 }: { children: ReactNode; className?: string; by?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [by, -by])
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">{children}</motion.div>
    </div>
  )
}
