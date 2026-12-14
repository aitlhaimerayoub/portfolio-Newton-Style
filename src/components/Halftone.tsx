import { useId } from 'react'

const ROWS = 12
const CELL = 14

/** Printed-dot dissolve over the last 168px of the section above. `color` is the section below. */
export function Halftone({ color }: { color: string }) {
  const id = useId()
  return (
    <svg aria-hidden="true" width="100%" height={ROWS * CELL} className="pointer-events-none relative z-20 block" style={{ color, marginTop: -ROWS * CELL }}>
      <defs>
        {Array.from({ length: ROWS }, (_, r) => (
          <pattern key={r} id={`${id}${r}`} width={CELL} height={CELL} x={r % 2 ? CELL / 2 : 0} y={r * CELL} patternUnits="userSpaceOnUse">
            <circle cx={CELL / 2} cy={CELL / 2} r={1 + (r / (ROWS - 1)) ** 1.15 * 9} fill="currentColor" />
          </pattern>
        ))}
      </defs>
      {Array.from({ length: ROWS }, (_, r) => (
        <rect key={r} y={r * CELL} width="100%" height={CELL + 0.5} fill={`url(#${id}${r})`} />
      ))}
    </svg>
  )
}
