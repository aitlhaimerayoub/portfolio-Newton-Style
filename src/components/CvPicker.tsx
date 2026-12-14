import { ChevronDown, Download } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { cvs } from '../data/site'
import { useText } from '../lib/i18n'

/** The CV button: it asks which language the visitor wants, then downloads that PDF. */
export function CvPicker({ className = '' }: { className?: string }) {
  const t = useText().about
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    const away = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    addEventListener('keydown', key)
    addEventListener('pointerdown', away)
    addEventListener('focusin', away)
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', away)
      removeEventListener('focusin', away)
    }
  }, [open])

  return (
    <div ref={root} className={`relative w-fit ${className}`}>
      <button ref={button} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className="btn btn-ink">
        {t.cv} <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {/* It opens upwards, so it never falls below the screen. The guide and the apple make room for it. */}
      <div
        id={id} data-guide-away={open ? '' : undefined}
        className={`absolute start-0 bottom-full z-10 mb-2 w-64 origin-bottom rounded-xl border border-[#d9a441] bg-[#fffaf0] p-2 text-[#23103f] shadow-[0_14px_34px_rgb(20_5_45/0.35)] transition-[opacity,scale,visibility] duration-200 ${open ? 'cv-open' : 'invisible scale-95 opacity-0'}`}
      >
        <p className="px-3 pt-1.5 pb-2 text-[0.875rem] font-semibold">{t.cvAsk}</p>
        <ul>
          {cvs.map((cv) => (
            <li key={cv.lang}>
              <a
                href={`${import.meta.env.BASE_URL}${cv.file}`} download onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-between gap-4 rounded-lg px-3 hover:bg-[#f3e3bd] focus-visible:bg-[#f3e3bd]"
              >
                <span lang={cv.lang}>{cv.name}</span>
                <span className="flex items-center gap-2 text-[0.8125rem]">PDF <Download size={16} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
