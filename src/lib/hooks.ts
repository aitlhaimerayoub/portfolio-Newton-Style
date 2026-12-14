import { useEffect, useState, useSyncExternalStore } from 'react'
import { useLang } from './i18n'
import { useTheme } from './theme'

export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => matchMedia(query).matches,
  )
}

/** Which section sits under the header, its background colour, and whether that is light or dark. */
export function useActiveSection() {
  const theme = useTheme()
  const lang = useLang()
  const [state, set] = useState({ id: 'top', tone: 'dark', color: 'var(--color-cobalt)' })
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-tone]')]
    const visible = new Set<HTMLElement>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target as HTMLElement)
          else visible.delete(e.target as HTMLElement)
        }
        // Later elements paint over earlier ones (stacked project panels), so the last one wins.
        const top = els.filter((el) => visible.has(el)).pop()
        if (!top) return
        // Project panels carry their colour on the inner sheet that tilts.
        const sheet = top.tagName === 'ARTICLE' ? top.firstElementChild! : top
        set({ id: top.closest('section')?.id ?? 'top', tone: top.dataset.tone!, color: getComputedStyle(sheet).backgroundColor })
      },
      { rootMargin: '-40px 0px -95% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [theme, lang])
  return state
}
