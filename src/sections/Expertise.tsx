import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Ledge } from '../components/Apple'
import { Art, artUrl } from '../components/Art'
import { Lines, Parallax } from '../components/Reveal'
import { expertiseTools } from '../data/site'
import { useText } from '../lib/i18n'
import { TechList } from '../components/Tech'

export function Expertise() {
  const text = useText()
  const t = text.expertise
  const [open, setOpen] = useState<number | null>(0)
  return (
    <>
      <section id="expertise" data-frame data-tone="dark" aria-labelledby="expertise-title" className="relative bg-cobalt">
        <Ledge size={[2.4, 3.6]} className="start-[86%] bottom-28 lg:start-[42%] lg:top-[calc(100svh-1.25rem)] lg:bottom-auto" />
        <Parallax by={30} className="absolute top-4 end-[-6%] w-[46vw] max-w-2xl lg:w-[34vw]">
          <img src={artUrl('cloud-a.webp')} alt="" width={1100} height={520} loading="lazy" className="drift w-full" />
        </Parallax>
        <div className="gutter relative grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="pt-20 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:pt-28">
              <Lines lines={t.title} className="relative z-10 text-title lg:text-[clamp(1.9rem,3.1vw,3.4rem)]" />
              <span id="expertise-title" className="sr-only">{text.sections.expertise}</span>
              <div className="relative mt-8 hidden min-h-0 flex-1 overflow-hidden lg:block">
                <Parallax by={50} className="absolute inset-x-0 top-10">
                  <Art name="muse" widths={[480, 900]} ratio={0.4325} sizes="32vw" alt={t.alt} className="mx-auto w-[82%] max-w-[30rem]" />
                </Parallax>
              </div>
            </div>
          </div>
          <div className="pt-10 pb-56 lg:col-span-6 lg:col-start-7 lg:pt-0 frame-edge">
            <div className="frame">
            <ul className="border-t border-milk/40">
              {t.items.map((e, i) => {
                const on = open === i
                return (
                  <li key={e.title} className="border-b border-milk/40">
                    <h3 className="tracking-[-0.02em]">
                      <button type="button" id={`exp-b-${i}`} aria-expanded={on} aria-controls={`exp-${i}`} onClick={() => setOpen(on ? null : i)} className="group flex w-full items-center justify-between gap-6 py-4 text-start text-[clamp(1.2rem,1.6vw,1.55rem)] leading-[1.08] lg:py-[min(1.1rem,1.7svh)]">
                        <span className="transition-transform duration-700 ease-silk group-hover:translate-x-3 rtl:group-hover:-translate-x-3">{e.title}</span>
                        <span className={`grid size-11 shrink-0 place-items-center rounded-full transition duration-500 ease-silk ${on ? 'rotate-45 bg-orange text-ink' : 'group-hover:bg-milk group-hover:text-cobalt'}`}>
                          <Plus size={22} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div id={`exp-${i}`} role="region" aria-labelledby={`exp-b-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                          <p className="max-w-[34rem] text-lead">{e.body}</p>
                          <TechList items={expertiseTools[i]} className="mt-5 pb-8 lg:pb-6" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
