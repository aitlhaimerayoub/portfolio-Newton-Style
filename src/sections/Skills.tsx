import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Ledge } from '../components/Apple'
import { Lines } from '../components/Reveal'
import { ToolTile } from '../components/ToolTile'
import { skills } from '../data/site'
import { useText } from '../lib/i18n'

export function Skills() {
  const text = useText()
  const t = text.skills
  return (
    <>
      <section id="skills" data-tone="light" aria-label={text.sections.skills} className="relative overflow-clip bg-paper text-ink">
        <div className="relative pb-56 frame-edge">
          <div data-frame className="gutter frame relative pt-20">
          <Lines lines={t.title} className="relative text-title" />
          <div className="relative mt-14 border-t border-ink/25 lg:mt-[4.5svh] lg:grid lg:grid-cols-2 lg:gap-x-[4vw]">
            <Ledge size={[3.6, 6.4]} className="end-[9%] top-0" />
            {skills.map((items, i) => <Group key={t.groups[i]} name={t.groups[i]} items={items} />)}
          </div>
          </div>
        </div>
      </section>
    </>
  )
}

/** The animations run only while the row is on screen, and start over each time you come back to it. */
function Group({ name, items }: { name: string; items: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.25 })
  return (
    <div ref={ref} className={`grid gap-x-8 gap-y-7 border-b border-ink/25 py-9 lg:block lg:py-[min(1.5rem,2.6svh)] ${seen ? 'play' : ''}`}>
      <h3 className="font-sans text-[1rem] leading-snug font-semibold tracking-normal lg:mb-3.5">{name}</h3>
      <ul className="flex flex-wrap gap-x-2 gap-y-8 sm:gap-x-3 lg:gap-x-1.5 lg:gap-y-4">
        {items.map((item, i) => <ToolTile key={item} name={item} index={i} />)}
      </ul>
    </div>
  )
}
