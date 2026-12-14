import { ArrowUpRight, Plus } from 'lucide-react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { lazy, Suspense, useRef, useState } from 'react'
import { Ledge } from '../components/Apple'
import { Art } from '../components/Art'
import type { Origin } from '../components/CaseStudy'
import { Fade, Lines } from '../components/Reveal'
import { projects, type Project } from '../data/site'
import { TechList } from '../components/Tech'
import { useText } from '../lib/i18n'
import { useMedia } from '../lib/hooks'

const loadCase = () => import('../components/CaseStudy')
const CaseStudy = lazy(loadCase)

const tones = {
  orange: 'panel-sun bg-orange text-ink',
  paper: 'bg-paper text-ink',
  blue: 'bg-deep text-milk',
}

export function Work() {
  const text = useText()
  const t = text.work
  const [open, setOpen] = useState<{ project: Project; origin: Origin } | null>(null)
  const stack = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const roomy = useMedia('(min-width: 1024px) and (min-height: 600px)')
  const { scrollYProgress } = useScroll({ target: stack, offset: ['start start', 'end end'] })

  return (
    <>
      <section id="work" data-frame aria-label={text.sections.work} className="relative">
        <div data-tone="light" className={`gutter bg-paper pt-20 pb-16 text-ink ${roomy ? 'flex h-[13rem] flex-col justify-end !pt-0 !pb-7' : ''}`}>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <Lines lines={roomy ? [t.title.join(' ')] : t.title} className="text-title lg:col-span-7" />
            <Fade className="lg:col-span-4 lg:col-start-9">
              <p className="text-lead">{t.intro}</p>
            </Fade>
          </div>
        </div>
        <div ref={stack} className="relative">
          {projects.map((p, i) => (
            <Panel key={p.id} project={p} index={i} progress={scrollYProgress} stacked={roomy} animate={roomy && !still} onOpen={(origin) => setOpen({ project: p, origin })} />
          ))}
        </div>
      </section>
      <Suspense fallback={null}>
        <AnimatePresence>
          {open && <CaseStudy key={open.project.id} project={open.project} origin={open.origin} onClose={() => setOpen(null)} />}
        </AnimatePresence>
      </Suspense>
    </>
  )
}

type PanelProps = { project: Project; index: number; progress: MotionValue<number>; stacked: boolean; animate: boolean; onOpen: (o: Origin) => void }

function Panel({ project: p, index, progress, stacked, animate, onOpen }: PanelProps) {
  const t = useText().work
  const words = t.projects[index]
  const still = useReducedMotion()
  const frame = useRef<HTMLDivElement>(null)
  const last = projects.length - 1
  const range = index < last ? [index / last, (index + 1) / last] : [0, 1]
  const moves = animate && index < last
  // Each panel tips back as the next one slides over it.
  const scale = useTransform(progress, range, moves ? [1, 0.9] : [1, 1])
  const rotateX = useTransform(progress, range, moves ? [0, -7] : [0, 0])
  const opacity = useTransform(progress, range, moves ? [1, 0.35] : [1, 1])

  // The painting zooms out as its panel arrives, then slowly in again while it is read and covered.
  const own = useScroll({ target: frame, offset: ['start end', 'end start'] }).scrollYProgress
  const at = index / last
  const pile = useTransform(progress, [at - 1 / last, at, at + 1 / last], [1.5, 1.04, 1.3])
  const single = useTransform(own, [0, 0.5, 1], [1.4, 1.04, 1.25])
  const zoom = stacked && index > 0 ? pile : single

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const cx = useSpring(x, { stiffness: 260, damping: 26 })
  const cy = useSpring(y, { stiffness: 260, damping: 26 })
  const [near, setNear] = useState(false)

  const open = () => {
    const r = frame.current!.getBoundingClientRect()
    onOpen({ top: Math.max(r.top, 0), left: Math.max(r.left, 0), right: Math.max(innerWidth - r.right, 0), bottom: Math.max(innerHeight - r.bottom, 0) })
  }

  return (
    <article data-frame={index ? '' : undefined} data-tone={p.tone === 'blue' ? 'dark' : 'light'} aria-labelledby={`p-${p.id}`} className={`${!stacked ? 'relative' : index ? 'sticky top-0 h-svh' : 'sticky top-0 h-[calc(100svh-13rem)]'} overflow-hidden bg-ink [perspective:1400px]`}>
      <motion.div style={{ scale, rotateX, opacity }} className={`grid h-full origin-top lg:grid-cols-12 ${tones[p.tone]}`}>
        <div
          ref={frame}
          className={`relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:min-h-[24rem] ${index % 2 ? 'lg:order-2' : ''} lg:col-span-7`}
          onPointerEnter={(e) => { void loadCase(); if (e.pointerType === 'mouse') setNear(true) }}
          onPointerLeave={() => setNear(false)}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            x.set(e.clientX - r.left)
            y.set(e.clientY - r.top)
          }}
        >
          <motion.div className="absolute inset-0" style={still ? undefined : { scale: zoom }}>
            <Art
              name={p.art.name} widths={p.art.widths} ratio={p.art.ratio} position={p.art.position} alt={words.alt}
              sizes={p.art.ratio > 2 ? '(min-width: 1024px) 130vw, 190vw' : '(min-width: 1024px) 72vw, 110vw'}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-silk ${near ? 'scale-[1.045]' : ''}`}
            />
          </motion.div>
          <Ledge size={[2.4, 3.8]} className={`bottom-[3%] ${index % 2 ? 'start-[12%]' : 'start-[88%]'}`} />
          <button type="button" onClick={open} tabIndex={-1} aria-hidden="true" className="absolute inset-0" />
          <motion.span aria-hidden="true" initial={{ scale: 0 }} style={{ x: cx, y: cy }} animate={{ scale: near ? 1 : 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="pointer-events-none absolute -top-12 -left-12 grid size-24 place-items-center rounded-full bg-orange text-ink">
            <Plus size={30} strokeWidth={1.5} />
          </motion.span>
        </div>

        <div className={`gutter flex flex-col justify-between gap-10 pt-8 pb-14 lg:col-span-5 lg:px-[clamp(2rem,3.6vw,4.5rem)] lg:pb-10 ${stacked && !index ? 'lg:pt-10' : 'lg:pt-24'} lg:gap-5 ${index % 2 ? 'lg:pl-[max(5.5vw,4rem)]' : ''}`}>
          <div>
            <h3 id={`p-${p.id}`} className="text-[clamp(1.7rem,2.8vw,3rem)] lg:[@media(max-height:820px)]:text-[clamp(1.7rem,min(2.8vw,6svh),3rem)]">{words.title}</h3>
            <p className="mt-6 max-w-[30rem] text-lead lg:mt-4">{words.summary}</p>
          </div>
          <div>
            <dl className="grid gap-4 text-[0.95rem] sm:grid-cols-[5.5rem_1fr]">
              <dt className="opacity-75">{t.year}</dt><dd className="-mt-3 font-semibold sm:mt-0">{p.year}</dd>
              <dt className="opacity-75">{t.context}</dt><dd className="-mt-3 font-semibold sm:mt-0">{words.kind}</dd>
              <dt className="opacity-75">{t.stack}</dt><dd className="-mt-2 sm:mt-0"><TechList items={p.stack} /></dd>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-6">
              <button type="button" onClick={open} onFocus={() => void loadCase()} className={`btn ${p.tone === 'blue' ? 'btn-solid' : 'btn-ink'}`}>
                <span>{t.open}<span className="sr-only"> {t.for} {words.title}</span></span> <Plus size={18} aria-hidden="true" />
              </button>
              {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-line">{t.live} <ArrowUpRight size={18} aria-hidden="true" /></a>}
              {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-line">GitHub <ArrowUpRight size={18} aria-hidden="true" /></a>}
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  )
}
