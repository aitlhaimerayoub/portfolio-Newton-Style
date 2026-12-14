import { Ledge } from '../components/Apple'
import { MeteorMap } from '../components/MeteorMap'
import { Lines } from '../components/Reveal'
import { StudyScenes } from '../components/StudyScenes'
import { Zoom } from '../components/Zoom'
import { useText } from '../lib/i18n'

export function Studies() {
  const t = useText()
  return (
    <section id="studies" data-tone="dark" aria-label={t.sections.studies} className="relative bg-night">
      <div data-frame className="relative overflow-clip">
        <div className="gutter frame relative pt-24 pb-28">
          <Ledge size={[2, 3]} className="bottom-12 left-[54%]" />
          <Lines lines={t.studies.journey} className="relative z-10 text-title lg:absolute lg:left-[clamp(1.25rem,5.5vw,7rem)] lg:top-24" />
          <Zoom from={0.65} to={0.9} rise={40} className="lg:mx-auto lg:w-[min(100%,calc((100svh-13.5rem)*2.3256))]"><MeteorMap /></Zoom>
        </div>
      </div>
      <StudyScenes />
    </section>
  )
}
