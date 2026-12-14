import { Moon, Sun } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { person, sections } from '../data/site'
import { useText } from '../lib/i18n'
import { useActiveSection } from '../lib/hooks'
import { toggleTheme, useTheme } from '../lib/theme'
import { lockScroll, scrollToId } from '../lib/scroll'
import { LanguagePicker } from './LanguagePicker'
import { Logo } from './Logo'
import { MenuStage } from './MenuStage'
import { Night } from './Sky'
import { SocialIcons } from './Social'

const silk = [0.16, 1, 0.3, 1] as const

export function Nav() {
  const t = useText()
  const { id: active, tone, color } = useActiveSection()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [backed, setBacked] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    if (Math.abs(y - prev) > 4) setHidden(y > prev && y > 500)
    setBacked(y > 320)
  })

  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    const main = document.querySelector('main')
    main?.setAttribute('inert', '')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', onKey)
    menu.current?.querySelector('a')?.focus({ preventScroll: true })
    return () => {
      unlock()
      main?.removeAttribute('inert')
      removeEventListener('keydown', onKey)
      toggle.current?.focus({ preventScroll: true })
    }
  }, [open])

  // The open menu goes from section to section by itself until the visitor takes over.
  const still = useReducedMotion()
  const [hot, setHot] = useState(0)
  const [held, setHeld] = useState(false)
  useEffect(() => {
    if (!open || held || still) return
    const id = setInterval(() => setHot((n) => (n + 1) % sections.length), 2200)
    return () => clearInterval(id)
  }, [open, held, still])
  const hold = (i: number) => {
    setHot(i)
    setHeld(true)
  }
  const flip = () => {
    setHeld(false)
    setHot(Math.max(0, sections.findIndex((s) => s === active)))
    setOpen(!open)
  }

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const wait = open
    setOpen(false)
    // Let the scroll lock release before moving.
    setTimeout(() => scrollToId(id), wait ? 60 : 0)
  }

  const theme = useTheme()
  const Icon = theme === 'dark' ? Sun : Moon
  const mode = theme === 'dark' ? t.nav.light : t.nav.dark
  const corner = document.dir === 'rtl' ? '8%' : '92%'
  const ink = tone === 'light' && !open && theme === 'light'
  return (
    <>
      <a href="#about" onClick={go('about')} className="btn btn-solid fixed top-3 left-3 z-[80] -translate-y-24 focus:translate-y-0">
        {t.nav.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[translate,color,background-color] duration-500 ease-silk focus-within:translate-y-0 ${hidden && !open ? '-translate-y-full' : ''} ${ink ? 'text-ink' : 'text-milk'}`}
        style={{ backgroundColor: backed && !open ? (theme === 'dark' ? 'var(--color-night)' : color) : 'transparent' }}
      >
        {theme === 'dark' && <div className={`transition-opacity duration-500 ${backed && !open ? '' : 'opacity-0'}`}><Night kind="field" /></div>}
        <nav aria-label={t.nav.main} className="gutter relative flex h-18 items-center justify-between gap-2 sm:gap-5 lg:h-22">
          <a href="#top" onClick={go('top')} className="flex min-h-11 items-center gap-2.5 font-semibold" aria-label={`${person.name}, ${t.nav.top}`}>
            <Logo className={`w-10 shrink-0 ${ink ? 'logo-ink' : ''}`} />
            <span className="whitespace-nowrap max-sm:hidden xl:max-2xl:hidden" dir="ltr">Ayoub <span className="logo-name">Ait Lhaimer</span></span>
          </a>
          <ul className="ms-auto hidden items-center gap-[clamp(1rem,1.7vw,2rem)] xl:flex">
            {sections.slice(0, -1).map((s) => (
              <li key={s}>
                <a href={`#${s}`} onClick={go(s)} aria-current={active === s ? 'true' : undefined} className="relative flex min-h-11 items-center text-[0.95rem] font-medium">
                  {t.sections[s]}
                  <span aria-hidden="true" className={`absolute inset-x-0 bottom-2 h-px origin-left bg-current transition-transform duration-500 ease-silk ${active === s ? '' : 'scale-x-0'}`} />
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" onClick={go('contact')} className={`btn min-h-11 py-2 ${ink ? 'btn-ink' : 'btn-solid'}`}>{t.sections.contact}</a>
            </li>
          </ul>
          <SocialIcons className="max-xl:ms-auto" />
          <LanguagePicker />
          <button type="button" onClick={toggleTheme} aria-label={mode} title={mode} className="grid h-11 w-9 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-silk hover:rotate-45 max-[359px]:hidden sm:w-11">
            <Icon size={20} aria-hidden="true" />
          </button>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" onClick={flip} className="-me-2 flex min-h-12 items-center gap-3 px-2 font-semibold xl:hidden">
            <span className="max-sm:sr-only">{open ? t.nav.close : t.nav.menu}</span>
            <span aria-hidden="true" className="relative block h-2.5 w-6">
              <span className={`absolute inset-x-0 top-0 h-0.5 bg-current transition-transform duration-500 ease-silk ${open ? 'translate-y-1 rotate-45' : ''}`} />
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-current transition-transform duration-500 ease-silk ${open ? '-translate-y-1 -rotate-45' : ''}`} />
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            ref={menu}
            data-lenis-prevent
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-deep xl:hidden"
            initial={{ clipPath: `circle(0% at ${corner} 4%)` }}
            animate={{ clipPath: `circle(150% at ${corner} 4%)` }}
            exit={{ clipPath: `circle(0% at ${corner} 4%)` }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <MenuStage now={sections[hot]} />
            <div className="gutter relative flex min-h-full flex-col gap-5 pt-20 pb-6 sm:pt-24">
              <ul>
                {sections.map((s, i) => (
                  <motion.li key={s} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.22 + i * 0.05, duration: 0.8, ease: silk }}>
                    <a
                      href={`#${s}`} onClick={go(s)}
                      onPointerEnter={(e) => { if (e.pointerType === 'mouse') hold(i) }}
                      onKeyUp={(e) => { if (e.key === 'Tab') hold(i) }}
                      className={`flex min-h-11 w-fit items-center gap-2.5 pe-4 text-[1.0625rem] font-medium transition-colors duration-500 ${hot === i ? 'text-[#ffe0c2]' : ''}`}
                    >
                      <span aria-hidden="true" className={`h-px bg-current transition-[width] duration-500 ease-silk ${hot === i ? 'w-6' : 'w-0 -me-2.5'}`} />
                      {t.sections[s]}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-col items-start gap-1 text-[0.9375rem]">
                <button type="button" onClick={toggleTheme} className="flex min-h-11 items-center gap-2.5 font-medium"><Icon size={17} aria-hidden="true" /> {mode}</button>
                <a href={`mailto:${person.email}`} className="link break-all [@media(max-height:640px)]:hidden">{person.email}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Ruler progress={scrollYProgress} ink={ink} />
    </>
  )
}

/** Measuring line at the page edge. A gold bead marks how far down you are. */
function Ruler({ progress, ink }: { progress: ReturnType<typeof useScroll>['scrollYProgress']; ink: boolean }) {
  const smooth = useSpring(progress, { stiffness: 120, damping: 28 })
  const top = useTransform(smooth, (v) => `${v * 100}%`)
  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-y-28 start-5 z-30 hidden w-3 transition-colors duration-500 xl:block ${ink ? 'text-ink' : 'text-milk'}`}>
      <div className="absolute inset-0 opacity-55 [background:repeating-linear-gradient(to_bottom,currentColor_0_1px,transparent_1px_calc((100%-1px)/40))]" />
      <motion.span className="absolute -left-0.5 size-2.5 -translate-y-1/2 rounded-full bg-[#d9a441] shadow-[0_0_12px_#d9a441]" style={{ top }} />
    </div>
  )
}
