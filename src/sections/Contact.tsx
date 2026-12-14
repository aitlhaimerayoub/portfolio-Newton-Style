import { ArrowRight, ArrowUp, Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Ledge } from '../components/Apple'
import { artUrl } from '../components/Art'
import { Fade, Lines, Parallax } from '../components/Reveal'
import { artCredits, person } from '../data/site'
import { SocialIcons } from '../components/Social'
import { Night, Sky } from '../components/Sky'
import { Window } from '../components/Window'
import { useText } from '../lib/i18n'
import { scrollToId } from '../lib/scroll'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

export function Contact() {
  const text = useText()
  const t = text.contact
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(null), 2600)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied('yes')
    } catch {
      setCopied('no')
    }
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    const get = (k: string) => String(d.get(k) ?? '').trim()
    const next: Errors = {}
    if (!get('name')) next.name = t.nameError
    if (!/^\S+@\S+\.\S+$/.test(get('email'))) next.email = t.emailError
    if (get('message').length < 10) next.message = t.messageError
    setErrors(next)
    setSent(false)
    const first = Object.keys(next)[0]
    if (first) {
      form.querySelector<HTMLElement>(`[name=${first}]`)?.focus()
      return
    }
    const body = `${get('message')}\n\n${get('name')}\n${get('email')}`
    location.href = `mailto:${person.email}?subject=${encodeURIComponent(`${t.subject} ${get('name')}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = (name: keyof Errors, label: string, extra: object, area = false) => {
    const props = { id: `f-${name}`, name, className: 'field', required: true, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `e-${name}` : undefined, ...extra }
    return (
      <div>
        <label htmlFor={`f-${name}`} className="mb-2 block font-semibold">{label}</label>
        {area ? <textarea rows={4} {...props} /> : <input {...props} />}
        {errors[name] && <p id={`e-${name}`} className="mt-2 font-medium text-[#ffd08a]">{errors[name]}</p>}
      </div>
    )
  }

  return (
    <>
      <section id="contact" data-frame data-tone="dark" aria-label={text.sections.contact} className="relative flow-root overflow-y-clip bg-cobalt">
        <Sky kind="dusk" />
        <Parallax by={90} className="absolute -end-[6%] top-2 w-[46vw] max-w-3xl min-w-52">
          <img src={artUrl('cloud-b.webp')} alt="" width={800} height={420} loading="lazy" className="drift w-full" />
        </Parallax>
        <div className="gutter frame relative z-10 pt-20">
          <Lines lines={t.title} className="text-title lg:text-[clamp(1.9rem,min(3.5vw,6svh),3.6rem)]" />
          <div className="mt-12 lg:mt-[3svh] lg:w-[43%] lg:max-w-2xl">
            <Fade>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={`mailto:${person.email}`} className="link inline-flex min-h-11 items-center text-lead font-semibold break-all">{person.email}</a>
                <button type="button" onClick={copy} className="flex min-h-11 items-center gap-2 font-medium">
                  {copied === 'yes' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                  <span aria-live="polite">{copied === 'yes' ? t.copied : copied === 'no' ? t.copyFailed : t.copy}</span>
                </button>
              </div>
            </Fade>
            <Fade delay={0.08}>
              <form onSubmit={submit} noValidate data-guide-away="narrow" className="mt-10 grid gap-6 lg:mt-[2svh] lg:gap-[2svh]">
                <div className="grid items-start gap-6 sm:grid-cols-2">
                  {field('name', t.name, { autoComplete: 'name' })}
                  {field('email', t.email, { type: 'email', dir: 'ltr', autoComplete: 'email' })}
                </div>
                {field('message', t.message, {}, true)}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button type="submit" className="btn btn-solid">{t.send} <ArrowRight size={18} aria-hidden="true" /></button>
                  <p aria-live="polite" className="max-w-xs text-[0.95rem]">
                    {sent ? t.sent : t.hint}
                  </p>
                </div>
              </form>
            </Fade>
          </div>
        </div>
        <Window alt={t.alt} />
      </section>
    </>
  )
}

/** 2026 becomes MMXXVI. */
function roman(year: number) {
  const steps: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
  return steps.reduce((out, [value, letters]) => {
    const times = Math.floor(year / value)
    year -= times * value
    return out + letters.repeat(times)
  }, '')
}

export function Footer() {
  const t = useText().footer
  const year = new Date().getFullYear()
  return (
    <footer data-tone="dark" data-guide-away="" className="footer-sky relative overflow-clip bg-ink">
      <Night kind="field" />
      <span aria-hidden="true" className="meteor" />
      <div className="gutter relative pt-16 pb-10 lg:pt-20">
        {/* Socrates, in Plato's Apology 38a, cut in capitals like an inscription. */}
        <figure className="text-center">
          <blockquote lang="grc" dir="ltr" className="greek mx-auto max-w-[62rem] text-[clamp(1.25rem,3.1vw,2.9rem)] leading-[1.35] text-balance">Ο ΑΝΕΞΕΤΑΣΤΟΣ ΒΙΟΣ ΟΥ ΒΙΩΤΟΣ ΑΝΘΡΩΠΩΙ</blockquote>
          <figcaption className="mt-5 text-milk/80">{t.quote}<br /><span className="text-orange">{t.author}</span></figcaption>
        </figure>
        <SocialIcons className="mt-9 justify-center gap-3" />
        <div className="relative mt-10 grid items-start gap-6 border-t border-milk/25 pt-7 max-lg:justify-items-center max-lg:text-center lg:grid-cols-3">
          <Ledge size={[2.2, 3]} className="start-[86%] top-0" />
          <p>© <time dateTime={String(year)} title={String(year)} className="tracking-[0.14em]">{roman(year)}</time> {person.name}<br /><span className="text-milk/75">{t.place}</span></p>
          <details className="lg:justify-self-center">
            <summary className="min-h-11 py-2 font-medium">{t.credits}</summary>
            <ul dir="ltr" lang="en" className="note mt-3 grid gap-2 text-start text-milk/80">{artCredits.map((c) => <li key={c}>{c}</li>)}</ul>
          </details>
          <button type="button" onClick={() => scrollToId('top')} className="btn btn-line lg:justify-self-end">{t.top} <ArrowUp size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  )
}
