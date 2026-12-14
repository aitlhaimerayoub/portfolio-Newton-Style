import { motion } from 'motion/react'

/** One constellation under each date of the timeline: Great Bear, Cassiopeia, Orion, Cygnus, Leo. */
const figures = [
  { stars: [[5, 15], [22, 10], [38, 18], [52, 28], [57, 50], [85, 52], [88, 28]], line: 'M5 15L22 10L38 18L52 28L57 50L85 52L88 28L52 28' },
  { stars: [[10, 20], [28, 50], [48, 28], [68, 55], [90, 25]], line: 'M10 20L28 50L48 28L68 55L90 25' },
  { stars: [[30, 8], [66, 12], [42, 37], [49, 35], [56, 33], [70, 62], [36, 65]], line: 'M36 65L42 37L30 8M42 37L49 35L56 33L66 12M56 33L70 62' },
  { stars: [[50, 5], [50, 25], [51, 45], [53, 66], [18, 32], [82, 17]], line: 'M50 5L50 25L51 45L53 66M18 32L50 25L82 17' },
  { stars: [[62, 10], [75, 14], [79, 28], [70, 40], [73, 59], [30, 57], [10, 58], [27, 40]], line: 'M62 10L75 14L79 28L70 40L73 59L30 57L10 58L27 40L70 40M27 40L30 57' },
]

export function Constellations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 bottom-[7%] hidden h-[36%] grid-cols-5 lg:grid">
      {figures.map((f, i) => (
        <motion.svg key={i} viewBox="-4 -4 108 78" className="h-full w-full overflow-visible px-[8%]" initial="out" whileInView="in" viewport={{ once: true, amount: 0.4 }}>
          <motion.path
            d={f.line} fill="none" stroke="#d9c6ff" strokeWidth={0.5} strokeOpacity={0.5}
            variants={{ out: { pathLength: 0 }, in: { pathLength: 1 } }} transition={{ duration: 2.4, delay: 0.5 + i * 0.35, ease: 'easeInOut' }}
          />
          {f.stars.map(([x, y], n) => (
            <g key={n} className="star" style={{ animationDelay: `${-((n * 1.7 + i) % 5)}s` }}>
              <circle cx={x} cy={y} r={4} fill="#c79bff" opacity={0.16} />
              <circle cx={x} cy={y} r={n % 3 ? 1.1 : 1.6} fill="#fff" />
            </g>
          ))}
        </motion.svg>
      ))}
    </div>
  )
}
