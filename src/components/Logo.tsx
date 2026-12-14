/** The A with its orbit. Letter strokes follow the text colour; the orbit takes its colours from .logo in index.css. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="525 195 485 410" aria-hidden="true" className={`logo ${className}`}>
      <defs>
        <linearGradient id="orbit" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--orbit-a)" />
          <stop offset="1" stopColor="var(--orbit-b)" />
        </linearGradient>
      </defs>
      <path fill="currentColor" d="M738 207H798L872 367L813 389L767 290L699 440Q642 470 594 514ZM840 455L906 431L972 570H893Z" />
      <path fill="var(--orbit-a)" d="M776 497H846L865 547L857 570H744Z" />
      <path fill="url(#orbit)" d="M850 268C930 264 998 288 998 334C998 385 930 415 850 442C740 478 620 505 533 593C575 520 650 462 740 425C810 396 947 380 947 318C947 290 910 274 850 268Z" />
    </svg>
  )
}
