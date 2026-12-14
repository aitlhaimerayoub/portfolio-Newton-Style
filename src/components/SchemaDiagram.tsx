import { motion } from 'motion/react'
import { useText } from '../lib/i18n'

// Redrawn from the original Express Food entity diagram (1591 x 812).
const tables: [name: string, x: number, y: number, w: number, h: number][] = [
  ['product_raw_materials', 102, 12, 320, 110], ['raw_materials', 602, 12, 291, 101], ['customized_raw_materials', 1102, 22, 309, 81],
  ['category', 412, 162, 191, 111], ['order_items', 722, 192, 151, 120], ['order_status_history', 1222, 162, 214, 80],
  ['product', 432, 362, 190, 161], ['unit', 732, 392, 180, 121], ['orders', 982, 352, 181, 221], ['status', 1332, 402, 210, 60],
  ['cart_items', 12, 432, 180, 50], ['feedback', 412, 582, 190, 61], ['cart', 172, 682, 180, 80], ['user', 732, 692, 190, 71],
  ['users_roles', 1112, 682, 130, 80], ['role', 1372, 682, 130, 80],
]
const links = [
  'M602 56H422', 'M893 62H1102', 'M307 122V418H432', 'M1142 103V232H873', 'M603 242H722', 'M512 273V362', 'M873 282H1062V352',
  'M1163 412H1282V242', 'M1382 242V402', 'M1163 452H1332', 'M622 450H732', 'M192 454H432', 'M112 482V722H172', 'M522 523V582',
  'M602 602H822V692', 'M352 726H732', 'M882 692V672H1022V573', 'M922 726H1112', 'M1242 722H1372',
]

export function SchemaDiagram() {
  const t = useText().work
  return (
    <figure>
      <div className="overflow-x-auto overscroll-x-contain rounded bg-deep p-4 text-milk sm:p-8" tabIndex={0} role="group" dir="ltr" aria-label={t.schema}>
        <svg viewBox="0 0 1556 776" className="w-full min-w-[46rem]" role="img" aria-label={t.schemaAlt}>
          {links.map((d, i) => (
            <motion.path key={d} d={d} fill="none" stroke="currentColor" strokeWidth={1.6} strokeOpacity={0.8} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.15 + i * 0.035, ease: 'easeInOut' }} />
          ))}
          {tables.map(([name, x, y, w, h]) => {
            const key = name === 'orders'
            return (
              <g key={name}>
                <rect x={x} y={y} width={w} height={h} rx={3} fill={key ? 'var(--color-orange)' : 'var(--color-cobalt)'} stroke="currentColor" strokeWidth={1.6} />
                <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fontFamily="var(--font-mono)" fontSize={name.length > 10 ? 14 : 16} fill={key ? 'var(--color-ink)' : 'currentColor'}>{name}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <figcaption className="note mt-3">{t.schema}</figcaption>
    </figure>
  )
}
