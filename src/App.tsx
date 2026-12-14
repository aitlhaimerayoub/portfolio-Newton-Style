import { MotionConfig } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Apple } from './components/Apple'
import { Backdrop } from './components/Backdrop'
import { Loader } from './components/Loader'
import { Sheet } from './components/Zoom'
import { Nav } from './components/Nav'
import { useLang } from './lib/i18n'
import { scrollToId, startSmoothScroll } from './lib/scroll'
import { About } from './sections/About'
import { Contact, Footer } from './sections/Contact'
import { Expertise } from './sections/Expertise'
import { Hero } from './sections/Hero'
import { Studies } from './sections/Studies'
import { Skills } from './sections/Skills'
import { Work } from './sections/Work'

// Loaded apart, after the page itself, so the guide never slows the first view.
const Guide = lazy(() => import('./components/Guide').then((m) => ({ default: m.Guide })))

function shouldPlayIntro() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash) return false
  try {
    if (sessionStorage.getItem('intro')) return false
    sessionStorage.setItem('intro', '1')
  } catch {
    // Storage can be blocked. The intro simply plays again.
  }
  return true
}
const intro = shouldPlayIntro()

export default function App() {
  const lang = useLang()
  const [ready, setReady] = useState(!intro)
  const [loaded, setLoaded] = useState(document.readyState === 'complete')
  const done = useCallback(() => setReady(true), [])

  useEffect(() => {
    const on = () => setLoaded(true)
    addEventListener('load', on)
    return () => removeEventListener('load', on)
  }, [])

  useEffect(() => {
    const stop = startSmoothScroll()
    const id = location.hash.slice(1)
    if (id) requestAnimationFrame(() => scrollToId(id))
    return stop
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      {intro && <Loader onDone={done} />}
      <Backdrop />
      <Nav />
      {/* A new key per language lets every headline and painting play its entrance again. */}
      <main key={lang} className="overflow-x-clip bg-night">
        <Sheet index={0}><Hero ready={ready} /></Sheet>
        <Sheet index={1} color="var(--color-paper)"><About /></Sheet>
        <Sheet index={2} color="var(--color-cobalt)"><Expertise /></Sheet>
        <Sheet index={3} color="var(--color-paper)"><Work /></Sheet>
        <Sheet index={4}><Studies /></Sheet>
        <Sheet index={5} color="var(--color-paper)"><Skills /></Sheet>
        <Sheet index={6} color="var(--color-cobalt)" last><Contact /></Sheet>
      </main>
      <Footer />
      <Apple key={`apple-${lang}`} ready={ready} />
      {ready && loaded && <Suspense fallback={null}><Guide key={`guide-${lang}`} /></Suspense>}
    </MotionConfig>
  )
}
