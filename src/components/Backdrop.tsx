import type { CSSProperties } from 'react'
import { greetings } from '../data/site'
import { useTheme } from '../lib/theme'
import { Night } from './Sky'

/** Where each word is born, where it drifts to, and its size. All in percent of the window, size in rem. */
const words = [
  [12, 78, 10, -34, 2.6], [30, 24, -16, -18, 1.7], [46, 88, 8, -46, 2.1], [58, 34, 14, -26, 1.5],
  [72, 70, 16, -30, 2.9], [88, 40, -12, -30, 1.8], [22, 52, -14, 24, 1.6], [66, 92, -14, -40, 1.9],
  [82, 16, 8, 28, 2.2], [40, 60, -20, -22, 1.4], [6, 30, 12, 26, 1.9], [94, 84, -10, -36, 1.6],
]

/** Dark mode: one night sky behind the whole site, where the four greetings float between the stars. */
export function Backdrop() {
  if (useTheme() !== 'dark') return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh overflow-hidden bg-night">
      <div className="sky-stars absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_12%_88%,rgb(200_80_150/0.16),transparent)]" />
      <Night kind="field" />
      {words.map(([x, y, dx, dy, size], i) => {
        const g = greetings[i % greetings.length]
        return (
          <span
            key={i} lang={g.lang}
            className={`backdrop-word absolute font-display whitespace-nowrap text-milk ${i > 6 ? 'max-lg:hidden' : ''}`}
            style={{ left: `${x}%`, top: `${y}%`, fontSize: `${size}rem`, '--dx': `${dx}vw`, '--dy': `${dy}svh`, '--turn': `${i % 2 ? 14 : -14}deg`, animationDelay: `${-i * 4.3}s`, animationDuration: `${22 + (i % 4) * 5}s` } as CSSProperties}
          >
            {g.word}
          </span>
        )
      })}
    </div>
  )
}
