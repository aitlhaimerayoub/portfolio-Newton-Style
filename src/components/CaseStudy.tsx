import { ArrowLeft, ArrowUpRight, Mail, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { person, projects, type Project } from '../data/site'
import { useText } from '../lib/i18n'
import { TechList } from './Tech'
import { lockScroll } from '../lib/scroll'
import { Art } from './Art'
import { SchemaDiagram } from './SchemaDiagram'

export type Origin = { top: number; right: number; bottom: number; left: number }

/** Full-screen case study. It opens out of the painting that was clicked. */
export default function CaseStudy({ project: p, origin, onClose }: { project: Project; origin: Origin; onClose: () => void }) {
  const text = useText()
  const t = text.work
  const words = t.projects[projects.indexOf(p)]
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement as HTMLElement | null
    if (dialog && !dialog.open) dialog.showModal()
    const unlock = lockScroll()
    return () => {
      unlock()
      dialog?.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  const closed = `inset(${origin.top}px ${origin.right}px ${origin.bottom}px ${origin.left}px)`
  const ask = `mailto:${person.email}?subject=${encodeURIComponent(`${t.about} ${words.title}`)}`

  return (
    <motion.dialog
      ref={ref}
      className="case overflow-hidden bg-paper text-ink"
      aria-labelledby="case-title"
      data-lenis-prevent
      onCancel={(e) => { e.preventDefault(); onClose() }}
      initial={{ clipPath: closed }}
      animate={{ clipPath: 'inset(0px 0px 0px 0px)' }}
      exit={{ clipPath: closed, opacity: 0, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], opacity: { delay: 0.45, duration: 0.15 } } }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
    >
      <button type="button" onClick={onClose} className="btn btn-ink !fixed top-4 end-4 z-10 lg:end-6 lg:top-6">
        {text.nav.close} <X size={18} aria-hidden="true" />
      </button>
      <div className="h-full overflow-y-auto overscroll-contain">
        <div className="h-[52svh] overflow-hidden lg:h-[68svh]">
          <motion.div className="h-full" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}>
            <Art name={p.art.name} widths={p.art.widths} ratio={p.art.ratio} position={p.art.position} sizes="100vw" alt={words.alt} eager className="h-full w-full object-cover" />
          </motion.div>
        </div>
        <motion.div className="gutter pt-10 pb-20 lg:pt-16 lg:pb-28" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <p className="note text-ink/70">{p.art.credit}</p>
          <h2 id="case-title" className="mt-8 text-title">{words.title}</h2>
          <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
            <dl className="grid content-start gap-5 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
              <div><dt className="text-ink/70">{t.year}</dt><dd className="font-semibold">{p.year}</dd></div>
              <div><dt className="text-ink/70">{t.context}</dt><dd className="font-semibold">{words.kind}</dd></div>
              <div><dt className="text-ink/70">{t.builtWith}</dt><dd className="mt-2"><TechList items={p.stack} /></dd></div>
            </dl>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="text-[clamp(1.02rem,1.2vw,1.2rem)] leading-[1.42]">{words.overview}</p>
              <ul className="mt-10 border-t border-ink/25">
                {words.highlights.map((h) => <li key={h} className="border-b border-ink/25 py-4 font-medium">{h}</li>)}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                {p.live && <a className="btn btn-solid" href={p.live} target="_blank" rel="noreferrer">{t.visit} <ArrowUpRight size={18} aria-hidden="true" /></a>}
                {p.github && <a className="btn btn-ink" href={p.github} target="_blank" rel="noreferrer">{t.code} <ArrowUpRight size={18} aria-hidden="true" /></a>}
                {!p.live && !p.github && <a className="btn btn-solid" href={ask}>{t.ask} <Mail size={18} aria-hidden="true" /></a>}
                <button type="button" onClick={onClose} className="btn btn-line"><ArrowLeft size={18} aria-hidden="true" /> {t.back}</button>
              </div>
            </div>
          </div>
          {p.diagram && <div className="mt-16 lg:mt-24"><SchemaDiagram /></div>}
        </motion.div>
      </div>
    </motion.dialog>
  )
}
