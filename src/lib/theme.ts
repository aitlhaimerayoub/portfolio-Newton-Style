import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'
const listeners = new Set<() => void>()
const root = document.documentElement
const read = (): Theme => (root.dataset.theme === 'light' ? 'light' : 'dark')

/** index.html sets the first value before the page paints, so there is no flash. */
export function useTheme() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
  )
}

export function toggleTheme() {
  const next: Theme = read() === 'dark' ? 'light' : 'dark'
  const apply = () => {
    root.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0b0718' : '#0a46e6')
    listeners.forEach((l) => l())
  }
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage can be blocked. The choice then lasts for this visit only.
  }
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply)
  else apply()
}
