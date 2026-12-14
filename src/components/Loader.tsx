import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { greetings } from '../data/site'
import { useText } from '../lib/i18n'
import { artUrl } from './Art'

/** Short greeting in four languages, then the apple opens onto the page. Plays once per visit. */
export function Loader({ onDone }: { onDone: () => void }) {
  const t = useText().nav
  const [step, setStep] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (open) return
    if (step >= greetings.length) {
      setOpen(true)
      onDone()
      return
    }
    const timer = setTimeout(() => setStep((s) => s + 1), step === 0 ? 420 : 300)
    return () => clearTimeout(timer)
  }, [step, open, onDone])

  const g = greetings[Math.min(step, greetings.length - 1)]
  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          role="status"
          aria-label={t.loading}
          className="fixed inset-0 z-[70] grid place-items-center bg-deep"
          exit={{ clipPath: ['circle(150% at 50% 50%)', 'circle(0% at 50% 50%)'] }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          style={{ clipPath: 'circle(150% at 50% 50%)' }}
        >
          <div className="flex flex-col items-center gap-8" aria-hidden="true">
            <motion.img
              src={artUrl('apple-gold-320.webp')}
              alt=""
              width={320}
              height={320}
              className="w-28"
              initial={{ rotate: -120, scale: 0.6 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
            <span lang={g.lang} className="h-[1.3em] font-display text-4xl font-light italic">{g.word}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
