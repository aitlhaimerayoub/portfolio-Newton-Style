import { Download } from 'lucide-react'
import { motion } from 'motion/react'
import { Art } from '../components/Art'
import { Gift } from '../components/Gift'
import { Fade, Lines, ScrubText } from '../components/Reveal'
import { SpaceWords } from '../components/SpaceWords'
import { Timeline } from '../components/Timeline'
import { Zoom } from '../components/Zoom'
import { person } from '../data/site'
import { useText } from '../lib/i18n'

export function About() {
  const text = useText()
  const t = text.about
  return (
    <>
      <section id="about" data-tone="light" aria-label={text.sections.about} className="relative overflow-clip bg-paper text-ink">
        <div data-frame className="gutter frame pt-20">
          <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-y-[5svh]">
            <ScrubText text={t.statement} className="font-display text-[clamp(1.35rem,2.5vw,2.5rem)] leading-[1.2] font-light tracking-[-0.02em] text-balance lg:col-span-12 lg:max-w-[38em] lg:text-[clamp(1.35rem,min(1.9vw,3.7svh),2.3rem)]" />
            <Zoom className="lg:col-span-6 lg:self-center">
              <Gift>
                <motion.div
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, amount: 0 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* The photo from the CV. For a sharper one, replace public/art/ayoub-650.webp with a square image. */}
                  <Art name="ayoub" widths={[650]} ratio={1} sizes="26rem" alt={t.photo} className="w-full" />
                </motion.div>
              </Gift>
            </Zoom>
            <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
              <Lines lines={t.title} className="text-head" />
              <Fade delay={0.1}>
                <dl className="mt-10 border-t border-ink/25 lg:mt-5">
                  {t.facts.map((f) => (
                    <div key={f.term} className="grid gap-x-6 gap-y-1 border-b border-ink/25 py-4 lg:py-2.5 sm:grid-cols-[9rem_1fr]">
                      <dt className="text-ink/70">{f.term}</dt>
                      <dd className="font-semibold">{f.detail}</dd>
                    </div>
                  ))}
                </dl>
                <a href={`${import.meta.env.BASE_URL}${person.cv}`} download className="btn btn-ink mt-8 lg:mt-6">
                  {t.cv} <Download size={18} aria-hidden="true" />
                </a>
              </Fade>
            </div>
          </div>
        </div>

        <section id="experience" data-frame data-tone="light" aria-label={text.sections.experience} className="gutter frame bg-paper pt-24 pb-20">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2 className="text-head">{text.experience.title}</h2>
            <p className="text-ink/80">
              <span className="hidden lg:inline">{text.experience.hover}</span>
              <span className="lg:hidden">{text.experience.tap}</span>
            </p>
          </div>
          <Zoom from={0.8} to={0.92} rise={40}><Timeline /></Zoom>
        </section>

        <SpaceWords />

        {/* Room for the halftone edge of the next section. */}
        <div className="h-[168px] bg-night" />
      </section>
    </>
  )
}
