import { useSyncExternalStore } from 'react'
import { ar } from '../i18n/ar'
import { en, type Text } from '../i18n/en'
import { fr } from '../i18n/fr'
import { ru } from '../i18n/ru'

export const languages = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'ar', name: 'العربية' },
  { code: 'ru', name: 'Русский' },
] as const
export type Lang = (typeof languages)[number]['code']

const texts: Record<Lang, Text> = { en, fr, ar, ru }
const known = (v?: string | null): v is Lang => Boolean(v && v in texts)
const listeners = new Set<() => void>()

/** Order: ?lang= in the address, then the last choice, then the browser language, then English. */
function first(): Lang {
  const asked = new URLSearchParams(location.search).get('lang')
  if (known(asked)) return asked
  try {
    const saved = localStorage.getItem('lang')
    if (known(saved)) return saved
  } catch {
    // Storage can be blocked. Fall through to the browser language.
  }
  return navigator.languages.map((l) => l.slice(0, 2).toLowerCase()).find(known) ?? 'en'
}

let current = first()
function apply() {
  const root = document.documentElement
  root.lang = current
  root.dir = current === 'ar' ? 'rtl' : 'ltr'
  document.title = texts[current].meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', texts[current].meta.description)
}
apply()

export function setLang(next: Lang) {
  current = next
  try {
    localStorage.setItem('lang', next)
  } catch {
    // The choice then lasts for this visit only.
  }
  // A ?lang= left in the address would undo the choice on reload.
  const url = new URL(location.href)
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', next)
    history.replaceState(null, '', url)
  }
  apply()
  listeners.forEach((l) => l())
}

export function useLang() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
  )
}

/** All the words of the site in the current language. */
export const useText = () => texts[useLang()]
