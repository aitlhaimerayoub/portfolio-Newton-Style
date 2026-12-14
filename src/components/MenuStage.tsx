import { motion } from 'motion/react'
import { mirrored, poses, src, type Pose } from '../data/guide'
import { sections } from '../data/site'
import { useTheme } from '../lib/theme'

const silk = [0.16, 1, 0.3, 1] as const

type Section = (typeof sections)[number]
/** Colour behind the menu for each section, and what the philosopher does there. */
const looks: Record<Section, { dark: string; light: string; pose: Pose }> = {
  about: { dark: '#2a1350', light: '#062fb0', pose: 'explain' },
  experience: { dark: '#1d1c62', light: '#04175e', pose: 'think' },
  expertise: { dark: '#54186c', light: '#3a2bb5', pose: 'vision' },
  work: { dark: '#702566', light: '#6a249c', pose: 'left' },
  studies: { dark: '#103254', light: '#0a3d7a', pose: 'think' },
  skills: { dark: '#7a2148', light: '#8c1f66', pose: 'left' },
  contact: { dark: '#83342a', light: '#9c3d12', pose: 'explain' },
}

/** The scene behind the menu links: its colour follows the section, and the philosopher comes out of the corner. */
export function MenuStage({ now }: { now: Section }) {
  const theme = useTheme()
  const rtl = document.dir === 'rtl'
  const turn = (p: Pose) => (rtl && mirrored[p]) || p
  const pose = turn(looks[now].pose)
  const all = [...new Set(sections.map((s) => turn(looks[s].pose)))]
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {sections.map((s) => (
        <div key={s} className={`absolute inset-0 transition-opacity duration-700 ${s === now ? '' : 'opacity-0'}`} style={{ backgroundColor: looks[s][theme] }} />
      ))}
      <div className="menu-glow absolute end-[-20vmin] bottom-[-20vmin] size-[110vmin]" />
      <motion.div
        className="absolute end-2 bottom-0 h-[min(42svh,60vw)] w-full sm:end-8 sm:h-[min(58svh,56vw)]"
        initial={{ y: '105%', scale: 0.8 }} animate={{ y: 0, scale: 1 }} exit={{ y: '105%' }}
        transition={{ delay: 0.35, duration: 1.1, ease: silk }}
      >
        {all.map((p) => (
          <img
            key={p} src={src(p)} alt="" width={poses[p].w} height={poses[p].h} decoding="async"
            className={`absolute end-0 bottom-0 h-full w-auto max-w-none origin-bottom transition-[opacity,scale,translate] duration-500 ease-silk ${p === pose ? '' : 'translate-y-[6%] scale-95 opacity-0'}`}
          />
        ))}
      </motion.div>
    </div>
  )
}
