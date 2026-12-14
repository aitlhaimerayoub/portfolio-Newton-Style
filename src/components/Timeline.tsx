import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Ledge } from './Apple'
import { Constellations } from './Constellations'
import { Night } from './Sky'
import { useText } from '../lib/i18n'
import { useMedia } from '../lib/hooks'

const silk = [0.16, 1, 0.3, 1] as const

/** Career line. Hover, focus or tap a date and a card says what was done there. */
export function Timeline() {
  const { jobs } = useText().experience
  const wide = useMedia('(min-width: 1024px)')
  const [open, setOpen] = useState<number | null>(null)
  const root = useRef<HTMLOListElement>(null)

  useEffect(() => {
    if (open === null) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(null)
    addEventListener('keydown', key)
    addEventListener('pointerdown', away)
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', away)
    }
  }, [open])

  return (
    <div className="timeline relative mt-6 rounded-2xl border border-milk/40 px-5 text-milk py-8 lg:mt-6 lg:min-h-[min(36rem,68svh)] lg:px-10 lg:py-10">
      <div className="absolute inset-0 overflow-hidden rounded-2xl"><Night kind="field" /></div>
      <Ledge size={[2.2, 2.8]} className="start-[88%] top-full lg:start-1/2 lg:top-0" />
      <Constellations />
      <ol ref={root} className="relative grid gap-3 lg:grid-cols-5 lg:gap-0">
        <motion.span
          aria-hidden="true"
          className="absolute top-6 bottom-8 start-[11px] w-[3px] origin-top bg-milk lg:top-[calc(3.5rem-1.5px)] lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-[3px] lg:w-auto lg:origin-left"
          initial={wide ? { scaleX: 0 } : { scaleY: 0 }}
          whileInView={{ scaleX: 1, scaleY: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.8, ease: silk }}
        />
        {jobs.map((j, i) => {
          const on = open === i
          const side = i === 0 ? 'lg:start-0' : i === jobs.length - 1 ? 'lg:end-0' : 'lg:start-1/2 lg:-ms-[11.5rem]'
          return (
            <li
              key={j.period}
              className={`relative ${on ? 'z-10' : ''}`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && wide && setOpen(i)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && wide && setOpen(null)}
            >
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`job-${i}`}
                // With a mouse the card is already open from the hover, so a click keeps it.
                onClick={(e) => setOpen(on && !(wide && e.detail > 0) ? null : i)}
                className="group grid w-full grid-cols-[1.6rem_1fr] items-center gap-x-4 py-2 text-start lg:flex lg:flex-col lg:gap-0 lg:py-0 lg:text-center"
              >
                <span className="col-start-2 text-[1.1rem] leading-tight font-bold lg:flex lg:h-11 lg:items-start lg:text-[1.2rem]">{j.mark}</span>
                <span aria-hidden="true" className={`col-start-1 row-span-2 row-start-1 block size-6 rounded-full transition duration-500 ease-silk ${on ? 'scale-125 bg-orange shadow-[0_0_28px_6px_var(--color-orange)]' : 'bg-milk group-hover:scale-125'}`} />
                <span aria-hidden="true" className="hidden h-20 w-0 border-l-4 border-dotted border-milk/80 lg:mt-3 lg:block" />
                <span className="note col-start-2 mt-1 w-fit rounded-xl text-milk/90 lg:mt-3 lg:border lg:border-milk/60 lg:mx-1.5 lg:px-2 lg:py-2 xl:px-3.5">
                  {j.label}<br className="max-lg:hidden" /><span className="lg:hidden">, </span>{j.short}
                </span>
              </button>
              <AnimatePresence>
                {on && (
                  <motion.div
                    id={`job-${i}`}
                    role="region"
                    data-guide-away=""
                    aria-label={`${j.role}, ${j.period}`}
                    className={`max-lg:ms-10 max-lg:overflow-hidden lg:absolute lg:top-[5.1rem] lg:w-[23rem] lg:pt-4 ${side}`}
                    initial={wide ? { opacity: 0, y: 18, scale: 0.94 } : { opacity: 0, height: 0 }}
                    animate={wide ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, height: 'auto' }}
                    exit={wide ? { opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.18 } } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.5, ease: silk }}
                  >
                    <div className="rounded-xl bg-milk p-5 text-ink max-lg:my-2 lg:p-5 lg:shadow-[0_24px_70px_rgb(0_0_0/0.45)]">
                      <p className="text-[0.9rem] font-semibold">{j.period}</p>
                      <h4 className="mt-2 font-display text-[1.4rem] leading-[1.15] font-normal tracking-tight">{j.role}</h4>
                      <p className="mt-1 text-ink/75">{j.place}</p>
                      <p className="mt-3 font-medium">{j.body}</p>
                      <ul className="mt-3 grid gap-1.5 text-[0.95rem]">
                        {j.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-orange" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
