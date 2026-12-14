import { X } from 'lucide-react'
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { mirrored, poses, src, type Pose } from '../data/guide'
import { useLang, useText } from '../lib/i18n'

type Stop = 'top' | 'about' | 'experience' | 'expertise' | 'work' | 'studies' | 'skills' | 'contact'

type Side = 'left' | 'right'

/** Where he stands in each section and what he does there. Arabic mirrors the page, so it mirrors this too. */
const stops: Record<Stop, { side: Side; pose: Pose }> = {
  top: { side: 'right', pose: 'welcome' },
  about: { side: 'right', pose: 'left' },
  experience: { side: 'right', pose: 'left' },
  expertise: { side: 'left', pose: 'vision' },
  work: { side: 'left', pose: 'right' },
  studies: { side: 'right', pose: 'left' },
  skills: { side: 'left', pose: 'right' },
  contact: { side: 'right', pose: 'welcome' },
}
const ids = Object.keys(stops) as Stop[]
const flipped: Record<Side, Side> = { left: 'right', right: 'left' }

function wasHidden() {
  try {
    return localStorage.getItem('guide') === 'off'
  } catch {
    return false
  }
}

/** Follows the scroll: the current section, and whether something at the foot of the screen needs the room. */
function useStop() {
  const [state, set] = useState<{ at: Stop; busy: boolean }>({ at: 'top', busy: false })
  useEffect(() => {
    let settle = 0
    let wait = 0
    const read = () => {
      wait = 0
      const vh = innerHeight
      const box = (el: Element) => el.getBoundingClientRect()
      const at = ids.filter((id) => {
        const el = document.getElementById(id)
        return el && box(el).top < vh * 0.55
      }).pop() ?? 'top'
      const field = document.activeElement?.matches('input, textarea')
      const menu = document.getElementById('menu')
      const busy = Boolean(field || menu) || [...document.querySelectorAll<HTMLElement>('[data-guide-away]')].some((el) => {
        if (el.dataset.guideAway === 'narrow' && innerWidth >= 1024) return false
        const b = box(el)
        return b.top < vh * 0.97 && b.bottom > vh * 0.7
      })
      set((s) => (s.busy === busy ? s : { ...s, busy }))
      // He sets off once the visitor stays somewhere, so a fast scroll does not drag him through every stop.
      clearTimeout(settle)
      settle = window.setTimeout(() => set((s) => (s.at === at ? s : { ...s, at })), 260)
    }
    // Measuring on every frame would slow the scroll on phones.
    const ask = () => { wait ||= window.setTimeout(read, 120) }
    read()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    addEventListener('focusin', ask)
    addEventListener('focusout', ask)
    // The timeline opens its pop-up without any scroll.
    const jobs = new MutationObserver(ask)
    const line = document.getElementById('experience')
    if (line) jobs.observe(line, { childList: true, subtree: true })
    return () => {
      jobs.disconnect()
      clearTimeout(settle)
      clearTimeout(wait)
      removeEventListener('scroll', ask)
      removeEventListener('resize', ask)
      removeEventListener('focusin', ask)
      removeEventListener('focusout', ask)
    }
  }, [])
  return state
}

/** A Greek philosopher who walks from section to section and says a few words in each one. */
export function Guide() {
  const t = useText().guide
  const rtl = useLang() === 'ar'
  const still = useReducedMotion()
  const { at, busy } = useStop()
  const [off, setOff] = useState(wasHidden)
  const [here, setHere] = useState(false)
  const [talking, setTalking] = useState(false)
  const [walking, setWalking] = useState(false)
  const [size, setSize] = useState({ vw: 0, h: 0 })
  const [seen, setSeen] = useState<Pose[]>(['think', 'welcome'])
  const told = useRef(new Set<Stop>())
  const body = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const placed = useRef(false)

  // He arrives after the page itself has settled.
  useEffect(() => {
    const id = setTimeout(() => setHere(true), 1800)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    const el = body.current
    if (!el) return
    const measure = () => setSize({ vw: document.documentElement.clientWidth, h: el.offsetHeight })
    const ro = new ResizeObserver(measure)
    ro.observe(document.documentElement)
    ro.observe(el)
    return () => ro.disconnect()
  }, [here, off])

  // A new section: speak the first time, stay quiet on later visits unless asked.
  useEffect(() => {
    if (!here || off) return
    const first = !told.current.has(at)
    told.current.add(at)
    setTalking(first)
  }, [at, here, off])

  const speaking = talking && !busy
  const spoken = speaking && !walking
  // On a phone the hero has no room for him, so he makes his welcome in the next section.
  const narrow = size.vw < 1024
  const says: Stop = narrow && at === 'about' ? 'top' : at
  const line = t.lines[says]
  useEffect(() => {
    if (!spoken) return
    const id = setTimeout(() => setTalking(false), 2600 + line.length * 50)
    return () => clearTimeout(id)
  }, [spoken, line])

  const stop = stops[says]
  const side = rtl ? flipped[stop.side] : stop.side
  // Open arms need width, which a phone has to keep for the words.
  const pick: Pose = narrow && stop.pose === 'welcome' ? 'explain' : stop.pose
  const gesture = (rtl && mirrored[pick]) || pick
  const goal: Pose = speaking ? gesture : 'think'
  const pose: Pose = walking ? 'think' : goal

  // Load a pose the first time it is needed, then keep it, so a change is a soft cross-fade.
  useEffect(() => {
    if (here) setSeen((s) => (s.includes(gesture) ? s : [...s, gesture]))
  }, [gesture, here])

  const pad = size.vw >= 1280 ? 52 : 14
  const p = poses[goal]
  const wide = (p.w / p.h) * size.h
  const target = side === 'left' ? pad + wide * p.head
    : size.vw - pad - wide * (1 - p.head)
  // The words sit beside him along the foot of the screen, so together they cover one low strip.
  const free = size.vw - pad - 14 - wide - 12
  const bubble = Math.min(248, free)
  const start = side === 'left' ? pad + wide + 12 : size.vw - pad - wide - 12 - bubble

  useEffect(() => {
    if (!size.h) return
    const way = Math.abs(target - x.get())
    if (!placed.current || still || way < 2) {
      placed.current = true
      x.set(target)
      setWalking(false)
      return
    }
    const steps = way > 150
    setWalking(steps)
    const move = animate(x, target, {
      duration: steps ? Math.min(2.6, Math.max(0.9, way / 420)) : 0.6,
      ease: steps ? [0.4, 0, 0.35, 1] : [0.16, 1, 0.3, 1],
      onComplete: () => setWalking(false),
    })
    return () => move.stop()
  }, [target, still, size.h, x])

  const hide = (next: boolean) => {
    setOff(next)
    setTalking(!next)
    placed.current = false
    try {
      localStorage.setItem('guide', next ? 'off' : 'on')
    } catch {
      // The choice then lasts for this visit only.
    }
  }

  if (!here) return null
  if (off) {
    return (
      <button
        type="button" onClick={() => hide(false)} aria-label={t.call} tabIndex={busy ? -1 : undefined}
        className={`fixed end-3 bottom-3 z-35 size-12 overflow-hidden rounded-full border border-[#d9a441] bg-[#1f1040] transition-[translate,visibility] duration-500 ease-silk ${busy ? 'invisible translate-y-20' : ''}`}
      >
        <img src={src('think')} alt="" width={524} height={600} className="absolute top-1 left-[-14%] w-[150%] max-w-none" />
      </button>
    )
  }

  return (
    <aside aria-label={t.name} className="pointer-events-none fixed inset-x-0 bottom-0 z-35 h-0">
      <motion.div ref={body} style={{ x }} className="absolute bottom-0 left-0 h-[clamp(5.5rem,min(17svh,25vw),9.25rem)] w-0" dir="ltr">
        {/* Lowered to head and shoulders when he has nothing to say, gone when the page needs the room. */}
        <div className={`guide-rise h-full ${busy ? 'translate-y-[115%]' : speaking || walking ? '' : 'translate-y-[52%]'}`}>
          <div className={`relative h-full ${walking ? 'guide-walk' : 'guide-breathe'}`}>
            {seen.map((name) => {
              const { w, h, head } = poses[name]
              return (
                <img
                  key={name} src={src(name)} alt="" width={w} height={h} decoding="async"
                  className={`absolute bottom-0 left-0 h-full w-auto max-w-none transition-opacity duration-300 ${name === pose ? '' : 'opacity-0'}`}
                  style={{ translate: `${-head * 100}% 0` }}
                />
              )
            })}
            <button
              type="button" aria-label={t.ask} aria-expanded={spoken} tabIndex={busy ? -1 : undefined}
              onClick={() => setTalking((v) => !v)}
              className={`absolute inset-y-0 -left-8 w-16 cursor-pointer rounded-t-full lg:-left-11 lg:w-22 ${busy ? 'invisible' : 'pointer-events-auto'}`}
            />
          </div>
        </div>
      </motion.div>
      {spoken && (
        <motion.div
          key={at} initial={{ opacity: 0, scale: 0.7, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="pointer-events-auto absolute rounded-2xl border border-[#d9a441] bg-[#fffaf0] py-2.5 ps-3.5 pe-9 text-[0.8125rem] leading-snug text-[#23103f] shadow-[0_14px_34px_rgb(20_5_45/0.35)]"
          style={{ bottom: 12, left: start, width: bubble, transformOrigin: side === 'left' ? '0% 50%' : '100% 50%' }}
        >
          <p>
            {line.split(' ').map((word, i) => (
              <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: still ? 0 : 0.15 + i * 0.055, duration: 0.25 }}>{word} </motion.span>
            ))}
          </p>
          <button type="button" onClick={() => hide(true)} aria-label={t.hide} className="absolute end-0 top-0 grid size-9 cursor-pointer place-items-center rounded-full hover:text-[#8a3ffc]">
            <X size={15} aria-hidden="true" />
          </button>
          <span
            aria-hidden="true"
            className={`absolute size-2.5 rotate-45 border-[#d9a441] bg-[#fffaf0] ${side === 'left' ? 'top-5 -left-1.5 border-b border-l' : 'top-5 -right-1.5 border-t border-r'}`}
          />
        </motion.div>
      )}
    </aside>
  )
}
