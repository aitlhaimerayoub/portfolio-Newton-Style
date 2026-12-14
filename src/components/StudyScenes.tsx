import { Pause, Play } from 'lucide-react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'
import { studyArt } from '../data/site'
import { useText } from '../lib/i18n'
import { Ledge } from './Apple'
import { Art } from './Art'

const silk = [0.16, 1, 0.3, 1] as const
const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI']

/** Torn paper: a ragged top edge, in percent across and pixels down. */
function tear(seed: number, depth: number) {
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  let y = depth / 2
  const points = Array.from({ length: 61 }, (_, i) => {
    y = Math.min(Math.max(y + (rnd() - 0.5) * depth * 0.55, 0), depth)
    return `${((i / 60) * 100).toFixed(2)}% ${y.toFixed(1)}px`
  })
  return `polygon(${points.join(',')},100% 100%,0 100%)`
}
const edges = studyArt.map((_, i) => ({ paper: tear(311 + i * 97, 40), art: tear(887 + i * 131, 34) }))

/**
 * A short documentary: one chapter per school, full screen, playing on its own while it is in view.
 * The line above the current chapter is the clock. When it is full, the next chapter starts.
 */
export function StudyScenes() {
  const text = useText()
  const t = text.studies
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.45 })
  const still = useReducedMotion()
  const [{ now, before }, setScene] = useState<{ now: number; before: number | null }>({ now: 0, before: null })
  const [stopped, setStopped] = useState(false)
  const running = seen && !stopped && !still

  const go = (i: number) => setScene((s) => (s.now === i ? s : { now: i, before: s.now }))
  const item = t.items[now]
  const words = item.title.split(' ')

  return (
    <div ref={ref} data-frame data-guide-away="" className={`film relative h-[calc(100svh+10rem)] min-h-[44rem] overflow-hidden lg:min-h-[calc(34rem+10rem)] bg-night text-milk ${running ? '' : 'film-paused'}`}>
      {studyArt.map((a, i) => {
        const on = i === now
        return (
          <div key={a.name} aria-hidden="true" className={`film-scene absolute inset-x-0 top-0 h-[116%] ${on ? `z-2 ${before === null ? '' : 'film-enter'}` : i === before ? 'z-1' : 'z-0'}`}>
            <div className="absolute inset-x-0 -top-3 h-24 bg-[#f7efe6]" style={{ clipPath: edges[i].paper }} />
            <div className="absolute inset-0 overflow-hidden bg-night" style={{ clipPath: edges[i].art }}>
              <div className={`h-full w-full ${on || i === before ? (i % 2 ? 'film-pan-b' : 'film-pan-a') : ''}`}>
                <Art name={a.name} widths={[900, 1800]} ratio={a.ratio} position={a.position} sizes={a.ratio > 1 ? '(min-width: 1024px) 100vw, 200vw' : '100vw'} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-[#0a051a]" style={{ opacity: a.veil }} />
            </div>
          </div>
        )
      })}

      <div className="relative z-3 h-svh min-h-[34rem] p-4 sm:p-7 lg:px-14 lg:py-10">
        <div className="flex h-full flex-col justify-between border border-milk/70 p-5 sm:p-8 lg:p-11">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-sans text-[1.15rem] leading-tight font-bold tracking-normal">{t.title}</h3>
            {!still && (
              <button type="button" onClick={() => setStopped(!stopped)} className="-me-2 flex min-h-11 items-center gap-2.5 px-2 font-semibold">
                {stopped ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
                {stopped ? text.nav.play : text.nav.pause}
              </button>
            )}
          </div>

          <div key={now} aria-hidden="true">
            <motion.p className="text-[clamp(1.05rem,1.6vw,1.5rem)] font-semibold text-orange" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.9 }}>
              {item.period}
            </motion.p>
            <p className="mt-4 max-w-[17em] font-display text-[clamp(2.1rem,min(5vw,8.5svh),5.2rem)] leading-[1.04] font-light tracking-[-0.02em] text-balance rtl:leading-[1.35]">
              {words.map((w, i) => (
                <span key={i}>
                  <motion.span className="inline-block" initial={{ opacity: 0, y: still ? 0 : '0.45em' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 + i * 0.13, duration: 1.1, ease: silk }}>{w}</motion.span>{' '}
                </span>
              ))}
            </p>
            <motion.p className="mt-5 text-[clamp(1.05rem,1.5vw,1.4rem)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 + words.length * 0.13, duration: 1.1 }}>
              {item.place}
            </motion.p>
          </div>
          {/* The film shows one school at a time. Screen readers get all four. */}
          <ul className="sr-only">{t.items.map((s) => <li key={s.period}>{s.period}: {s.title}, {s.place}</li>)}</ul>

          <ol className="grid grid-cols-4 gap-3 sm:gap-6">
            {t.items.map((s, i) => {
              const on = i === now
              return (
                <li key={s.short} className="relative">
                  {i === t.items.length - 1 && <Ledge size={[2, 3.2]} className="top-2 end-6" />}
                  <button type="button" onClick={() => go(i)} aria-label={s.short} aria-current={on ? 'step' : undefined} className={`block min-h-14 w-full pt-2 text-start transition-opacity duration-500 ${on ? '' : 'opacity-80 hover:opacity-100'}`}>
                    <span aria-hidden="true" className="block h-0.5 overflow-hidden bg-milk/35">
                      {on && <span className={`block h-full origin-left bg-orange rtl:origin-right ${still ? '' : 'film-clock'}`} onAnimationEnd={() => go((now + 1) % studyArt.length)} />}
                    </span>
                    <span aria-hidden="true" className="mt-3 flex items-baseline gap-3">
                      <span className="font-display">{numerals[i]}</span>
                      <span className={`max-sm:hidden ${on ? 'font-bold' : 'font-medium'}`}>{s.short}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}
