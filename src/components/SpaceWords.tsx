import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { greetings } from '../data/site'
import { useText } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import { Ledge } from './Apple'
import { Art } from './Art'
import { Zoom } from './Zoom'
import { Night } from './Sky'

/** Where each greeting comes to rest, and how far it travels from Socrates to get there. */
const places = [
  { at: 'left-[6%] top-[5%] lg:left-[9%] lg:top-[16%]', from: ['30vw', '38svh'] },
  { at: 'left-[50%] top-[12%] lg:left-[15%] lg:top-[58%]', from: ['22vw', '-18svh'] },
  { at: 'left-[10%] top-[22%] lg:left-[72%] lg:top-[13%]', from: ['-18vw', '34svh'] },
  { at: 'left-[52%] top-[31%] lg:left-[76%] lg:top-[53%]', from: ['-26vw', '-14svh'] },
]
/** Fainter echoes that keep leaving his hand and fade among the stars. */
const echoes = [[-34, -26], [12, -40], [38, -20], [-14, -44], [44, -34], [-44, -10], [24, -46], [-26, -38]]

/** Socrates, weightless, teaches four ways to say hello. From David's The Death of Socrates. */
export function SpaceWords() {
  const t = useText().about
  const light = useTheme() === 'light'
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.1 })
  const arrived = useInView(ref, { amount: 0.3, once: true })
  return (
    <div ref={ref} data-frame data-tone="dark" className={`relative h-[46rem] overflow-hidden bg-night text-milk lg:h-[max(34rem,100svh)] ${seen ? '' : 'space-paused'}`}>
      {light && <Night kind="stars" />}
      <div className="absolute bottom-[4%] left-1/2 w-[min(19rem,78vw)] -translate-x-1/2 lg:bottom-[9%] lg:w-[min(31rem,56svh)]">
        <Zoom from={0.45} to={0.8} rise={120}>
        <div className="space-drift">
          <div aria-hidden="true" className="absolute top-[3%] left-[58%]">
            {echoes.map(([x, y], i) => {
              const g = greetings[i % greetings.length]
              return <span key={i} lang={g.lang} className="space-echo absolute font-display text-[1.3rem] whitespace-nowrap" style={{ '--dx': `${x}vmax`, '--dy': `${y}svh`, animationDelay: `${i * 1.25}s` } as React.CSSProperties}>{g.word}</span>
            })}
          </div>
          <Art name="socrates" widths={[520, 1000]} ratio={0.8665} sizes="(min-width: 1024px) 31rem, 19rem" alt={t.socratesAlt} className="relative h-auto w-full" />
        </div>
        </Zoom>
      </div>
      <Ledge size={[2.2, 3.2]} className="bottom-[4%] left-[calc(50%+min(11rem,41vw))] lg:bottom-[9.5%] lg:left-[calc(50%+min(18rem,32svh))]" />
      <ul aria-label={t.spoken}>
        {greetings.map((g, i) => (
          <motion.li
            key={g.lang}
            className={`absolute ${places[i].at}`}
            initial={{ opacity: 0, scale: 0.15, x: places[i].from[0], y: places[i].from[1], rotate: i % 2 ? 50 : -50 }}
            animate={arrived ? { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 } : undefined}
            transition={{ delay: 0.3 + i * 0.35, duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={`space-word space-word-${i}`}>
              <span lang={g.lang} dir={g.lang === 'ar' ? 'rtl' : 'ltr'} className="block w-fit font-display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.25] font-light">{g.word}</span>
              <span className="mt-1 block">{t.languages[i]}</span>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
