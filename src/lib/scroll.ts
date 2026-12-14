import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

let lenis: Lenis | null = null
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Smooth wheel scrolling for mouse users. Touch devices keep their native scroll. */
export function startSmoothScroll() {
  if (reduced() || !matchMedia('(pointer: fine)').matches) return () => {}
  lenis = new Lenis({ autoRaf: true, lerp: 0.11 })
  const stop = settleOnFrames(lenis)
  return () => {
    stop()
    lenis?.destroy()
    lenis = null
  }
}

/** Layout position, not the position on screen: sections are zoomed while they move. */
export function pageTop(el: HTMLElement): number {
  // A sticky panel moves with the scroll, so it is placed from the panels before it.
  if (el.tagName === 'ARTICLE') {
    let top = pageTop(el.parentElement!)
    for (let n = el.previousElementSibling as HTMLElement | null; n; n = n.previousElementSibling as HTMLElement | null) top += n.offsetHeight
    return top
  }
  let top = 0
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop
  return top
}

/** Layout position of a point on the page, in pixels from its top left corner. */
export function pagePoint(el: HTMLElement) {
  let x = 0
  let y = 0
  let stuck = false
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) {
    x += n.offsetLeft
    if (!stuck) y += n.tagName === 'ARTICLE' ? pageTop(n) : n.offsetTop
    if (n.tagName === 'ARTICLE') stuck = true
  }
  return { x, y }
}

/**
 * When the wheel stops with a scene almost in place, the page glides the last part, so the scene
 * is seen whole. A scene the same turn of the wheel ran just past counts too. One notch away from a
 * scene at rest never pulls anybody back.
 */
function settleOnFrames(page: Lenis) {
  let timer = 0
  let down = true
  let from = 0
  const rest = () => {
    if (page.isStopped || !matchMedia('(min-width: 64rem) and (min-height: 35rem)').matches) {
      timer = 0
      return
    }
    if (Math.abs(page.velocity) > 1) {
      timer = window.setTimeout(rest, 80)
      return
    }
    const vh = innerHeight
    const here = scrollY
    const tops = [...document.querySelectorAll<HTMLElement>('[data-frame]')].map(pageTop)
    timer = 0
    const passed = tops.find((y) => (down ? y > from + 4 && y <= here : y < from - 4 && y >= here) && Math.abs(y - here) < vh * 0.25)
    const next = passed ?? (down ? tops.find((y) => y > here + 4) : tops.filter((y) => y < here - 4).pop())
    if (next !== undefined && Math.abs(next - here) < vh * 0.42) page.scrollTo(next, { duration: 0.9 })
  }
  const wheel = (e: WheelEvent) => {
    if (e.ctrlKey || !e.deltaY) return
    if (!timer) from = scrollY
    down = e.deltaY > 0
    clearTimeout(timer)
    timer = window.setTimeout(rest, 200)
  }
  addEventListener('wheel', wheel, { passive: true })
  return () => {
    clearTimeout(timer)
    removeEventListener('wheel', wheel)
  }
}

export function scrollToId(id: string) {
  const el = id === 'top' ? document.documentElement : document.getElementById(id)
  if (!el) return
  const top = id === 'top' ? 0 : pageTop(el)
  if (lenis) lenis.scrollTo(top, { duration: 1.5, force: true })
  else window.scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' })
  if (id !== 'top') {
    el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
  history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`)
}

let locks = 0
export function lockScroll() {
  locks++
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
  return () => {
    if (--locks > 0) return
    document.documentElement.style.overflow = ''
    lenis?.start()
  }
}
