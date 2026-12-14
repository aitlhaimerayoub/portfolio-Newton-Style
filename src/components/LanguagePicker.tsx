import { ChevronDown } from 'lucide-react'
import { languages, setLang, useLang, useText, type Lang } from '../lib/i18n'

/** A real select under a short label, so phones open their own picker. */
export function LanguagePicker({ className = '' }: { className?: string }) {
  const lang = useLang()
  const t = useText().nav
  return (
    <div className={`relative flex h-11 items-center gap-1 rounded-md px-1.5 font-semibold focus-within:outline-2 focus-within:outline-current ${className}`}>
      <span aria-hidden="true" dir="ltr">{lang.toUpperCase()}</span>
      <ChevronDown size={14} aria-hidden="true" />
      <select aria-label={t.language} value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="absolute inset-0 w-full cursor-pointer appearance-none opacity-0 [&>option]:bg-white [&>option]:text-black">
        {languages.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
      </select>
    </div>
  )
}
