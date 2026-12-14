import { ArrowDown, ArrowRight } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Ledge } from '../components/Apple'
import { Art, artUrl } from '../components/Art'
import { Lines } from '../components/Reveal'
import { Sky } from '../components/Sky'
import { useText } from '../lib/i18n'
import { scrollToId } from '../lib/scroll'

const silk = [0.16, 1, 0.3, 1] as const

/** Text whose letters move one after another. Screen readers get the plain words. */
function Wave({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <span dir="ltr" className="inline-block whitespace-nowrap">
      <span className="sr-only">{text} </span>
      <span aria-hidden="true">
        {[...text].map((c, i) => (c === ' ' ? ' ' : <span key={i} data-c={c} className="wave" style={{ animationDelay: `${2 + (from + i) * 0.13}s` }}>{c}</span>))}
      </span>
    </span>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const t = useText().hero
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const k = still ? 0 : 1
  const statueY = useTransform(p, [0, 1], ['0%', `${-14 * k}%`])
  const zoom = useTransform(p, [0, 1], [1, 1 + 0.45 * k])
  const textY = useTransform(p, [0, 1], [0, 60 * k])
  const ringTurn = useTransform(p, [0, 1], [0, 50 * k])
  const cloudA = useTransform(p, [0, 1], [0, -210 * k])
  const cloudB = useTransform(p, [0, 1], [0, -70 * k])

  // The scene leans a few degrees towards the pointer.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 18 })
  const sy = useSpring(my, { stiffness: 50, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7])
  const rotateX = useTransform(sy, [-0.5, 0.5], [3, -3])
  const shift = useTransform(sx, [-0.5, 0.5], [22, -22])

  const onMove = (e: React.PointerEvent) => {
    if (still || e.pointerType !== 'mouse') return
    mx.set(e.clientX / innerWidth - 0.5)
    my.set(e.clientY / innerHeight - 0.5)
  }

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1.1, ease: silk, delay },
  })

  return (
    <section id="top" ref={ref} data-tone="dark" onPointerMove={onMove} className="relative h-[calc(max(100svh,34rem)+168px)] overflow-clip bg-cobalt lg:h-[calc(max(100svh,42rem)+168px)]">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-deep),transparent_55%)] opacity-70" />
      <Sky kind="hero" />

      <motion.div style={{ y: cloudB, x: shift }} className="absolute top-[42%] -left-[24%] w-[46vw] max-w-3xl min-w-64 opacity-90 max-sm:hidden lg:top-[12%] lg:left-[38%] rtl:lg:left-[26%]">
        <img src={artUrl('cloud-b.webp')} alt="" width={800} height={420} className="drift w-full [--d:70s]" />
      </motion.div>

      {/* The orbits turn around the hand that holds the apple. */}
      <div className="absolute bottom-0 left-1/2 h-[calc(62svh+168px)] -translate-x-1/2 [perspective:1200px] lg:right-[9vw] lg:left-auto rtl:lg:right-auto rtl:lg:left-[9vw] lg:h-[calc(77svh+168px)] lg:translate-x-0">
        <motion.div style={{ y: statueY, scale: zoom, rotateX, rotateY }} className="relative h-[102%] origin-[40%_19%]">
          <motion.div
            className="relative h-full"
            initial={{ y: '18%', opacity: 0 }}
            animate={ready ? { y: 0, opacity: 1 } : undefined}
            transition={{ duration: 1.8, ease: silk }}
          >
            <motion.svg style={{ rotate: ringTurn }} viewBox="-500 -500 1000 1000" aria-hidden="true" className="absolute top-[18%] left-[40%] w-[190vmax] max-w-none -translate-x-1/2 -translate-y-1/2 lg:w-[150vmax]">
              {[90, 142, 200, 265, 338, 418, 490].map((r, i) => (
                <motion.circle
                  key={r}
                  r={r}
                  fill="none"
                  stroke="var(--color-milk)"
                  strokeWidth={i % 3 === 1 ? 1.1 : 0.6}
                  strokeOpacity={0.5}
                  strokeDasharray={['0.5 4', '26 12 2 12', '0.5 7', '60 18', '1 5', '34 22 1 8', '0.5 9'][i]}
                  strokeLinecap="round"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={ready ? { scale: 1, opacity: 1 } : undefined}
                  transition={{ duration: 2, ease: silk, delay: 0.15 + i * 0.07 }}
                />
              ))}
            </motion.svg>
            <Art name="newton" widths={[480, 720, 1000]} ratio={0.4936} sizes="(min-width: 1024px) 51svh, 44svh" eager alt={t.alt} className="relative h-full w-auto max-w-none" />
            {/* Newton's open hand. With reduced motion the apple stays in it. */}
            <Ledge size={[2.5, 3.1]} className="top-[19.7%] left-[40.5%]" />
            {still && <img src={artUrl('apple-gold-320.webp')} alt="" width={320} height={320} className="absolute top-[15%] left-[35.7%] w-[9.6%]" />}
          </motion.div>
        </motion.div>
      </div>

      <motion.div style={{ y: cloudA }} className="absolute bottom-[90px] -left-[12%] w-[78vw] max-w-5xl min-w-96 opacity-60 lg:left-[46%] rtl:lg:left-[-4%] lg:bottom-[40px] lg:w-[50vw] lg:opacity-100">
        <img src={artUrl('cloud-a.webp')} alt="" width={1100} height={520} className="drift w-full [--d:48s]" />
      </motion.div>

      <div className="hero-fade absolute inset-x-0 bottom-[168px] h-[46svh] bg-[linear-gradient(to_top,var(--color-cobalt)_30%,transparent)] lg:hidden" />

      <motion.div style={{ y: textY }} className="gutter pointer-events-none relative flex h-[max(100svh,34rem)] flex-col justify-between pt-22 pb-7 lg:h-[max(100svh,42rem)] lg:justify-end lg:gap-8 lg:pt-28 lg:pb-[9svh]">
        <Lines as="h1" play={ready} delay={0.35} lines={[<Wave key="f" text="Ayoub" />, <Wave key="l" text="Ait Lhaimer" from={5} />]} dir="ltr" className="text-hero leading-[0.92] rtl:justify-items-end lg:text-[clamp(3.6rem,min(6.6vw,14svh),7.75rem)]" />
        <div className="pointer-events-auto max-w-[30rem]">
          <motion.p {...rise(0.8)} className="text-lead leading-snug font-medium">
            {t.intro}
          </motion.p>
          <motion.div data-guide-away="narrow" {...rise(0.95)} className="mt-6 flex gap-3">
            <a href="#work" onClick={(e) => { e.preventDefault(); scrollToId('work') }} className="btn btn-solid whitespace-nowrap max-sm:flex-1 max-sm:gap-2 max-sm:px-2 max-sm:text-[0.95rem]">
              {t.work} <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact') }} className="btn btn-line bg-cobalt/40 whitespace-nowrap max-sm:flex-1 max-sm:gap-2 max-sm:px-2 max-sm:text-[0.95rem]">
              {t.start} <ArrowRight size={18} aria-hidden="true" className="max-[359px]:hidden" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
