import {
  AlarmClock, Braces, Cat, ChartNoAxesCombined, CloudUpload, CodeXml, Diamond, Droplets, Eye, Feather, Footprints, GitBranch, KeyRound, Keyboard, Layers,
  Leaf, ListChecks, Megaphone, MonitorSmartphone, Moon, Network, PaintBucket, Palette, PawPrint, Power, Presentation, Repeat, Rocket, Search, Send, Server, Shapes, Ship,
  Table2, Triangle, Unplug, Waves, type LucideIcon,
} from 'lucide-react'
import { useText } from '../lib/i18n'
import { TechIcon } from './Tech'

type Move = 'sway' | 'bounce' | 'flip' | 'pulse' | 'dive' | 'pounce' | 'float' | 'fly' | 'spin' | 'type' | 'stomp' | 'sail'
type Bit = 'steam' | 'bean' | 'leaf' | 'drop' | 'spark' | (string & {})

/**
 * What each tool stands for. `prop` appears first and turns into the logo, `move` is how the logo
 * then lives, and `bits` are the small things that rise from it (a name, or any text).
 */
const stories: Record<string, { prop: LucideIcon | 'bean'; move: Move; bits?: Bit[] }> = {
  Java: { prop: 'bean', move: 'sway', bits: ['steam', 'bean', 'steam'] },
  TypeScript: { prop: Keyboard, move: 'type', bits: [':', 'T', ';'] },
  JavaScript: { prop: Braces, move: 'bounce', bits: ['{', '…', '}'] },
  Kotlin: { prop: Diamond, move: 'flip' },
  SQL: { prop: Table2, move: 'stomp', bits: ['*'] },
  HTML: { prop: CodeXml, move: 'sway', bits: ['<', '/', '>'] },
  CSS: { prop: Palette, move: 'spin', bits: ['#', '●', '%'] },
  'Spring Boot': { prop: Power, move: 'pulse', bits: ['leaf', 'leaf'] },
  Angular: { prop: Triangle, move: 'flip' },
  'Spring Security': { prop: KeyRound, move: 'pulse', bits: ['spark', 'spark'] },
  'Spring Data JPA': { prop: Leaf, move: 'sway', bits: ['leaf', 'leaf', 'leaf'] },
  Hibernate: { prop: Moon, move: 'float', bits: ['z', 'z', 'Z'] },
  'Angular Material': { prop: Layers, move: 'stomp' },
  Bootstrap: { prop: Footprints, move: 'bounce' },
  MySQL: { prop: Waves, move: 'dive', bits: ['drop', 'drop', 'drop'] },
  PostgreSQL: { prop: Footprints, move: 'stomp', bits: ['spark', 'spark'] },
  Oracle: { prop: Eye, move: 'pulse' },
  'SQL Server': { prop: Server, move: 'pulse' },
  H2: { prop: Droplets, move: 'float', bits: ['drop', 'drop'] },
  Git: { prop: GitBranch, move: 'spin' },
  GitHub: { prop: Cat, move: 'pounce' },
  GitLab: { prop: PawPrint, move: 'pounce' },
  Bitbucket: { prop: PaintBucket, move: 'sway', bits: ['drop', 'drop'] },
  Docker: { prop: Ship, move: 'sail', bits: ['drop', 'drop'] },
  Maven: { prop: Feather, move: 'float' },
  Postman: { prop: Send, move: 'fly', bits: ['spark'] },
  Jira: { prop: ListChecks, move: 'bounce', bits: ['✓', '✓'] },
  'CI/CD': { prop: Repeat, move: 'fly', bits: ['spark', 'spark'] },
  'SaaS sales': { prop: ChartNoAxesCombined, move: 'float', bits: ['+', '+'] },
  'Digital services': { prop: CloudUpload, move: 'pulse' },
  'Ads management': { prop: MonitorSmartphone, move: 'sway', bits: ['!', '♪'] },
  'Needs qualification': { prop: Search, move: 'pulse' },
  'Offer presentation': { prop: Megaphone, move: 'stomp' },
  'Client follow-up': { prop: AlarmClock, move: 'sway' },
  UML: { prop: Shapes, move: 'flip' },
  Merise: { prop: Table2, move: 'pulse' },
  REST: { prop: Unplug, move: 'spin' },
  Scrum: { prop: Presentation, move: 'spin' },
  DevOps: { prop: Network, move: 'sail' },
}
const plain = { prop: Rocket, move: 'float' as Move, bits: undefined }

function Bean({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <g transform="rotate(38 16 16)">
        <ellipse cx="16" cy="16" rx="9.5" ry="13.5" fill="#7a4a24" />
        <ellipse cx="13" cy="10" rx="3.5" ry="5" fill="#a56a3a" opacity=".7" />
        <path d="M16 3c-5 5 5 8 0 13s4 8 0 13" fill="none" stroke="#3c210d" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function Particle({ kind }: { kind: Bit }) {
  if (kind === 'bean') return <Bean className="size-4" />
  if (kind === 'steam') return <svg viewBox="0 0 8 20" className="h-5 w-2" aria-hidden="true"><path d="M4 19c-4-4 4-6 0-10s3-5 0-8" fill="none" stroke="#b98b6a" strokeWidth="1.8" strokeLinecap="round" /></svg>
  if (kind === 'leaf') return <Leaf className="size-4 fill-[#6db33f] text-[#3f7d1c]" aria-hidden="true" />
  if (kind === 'drop') return <span className="block size-2 rounded-[0_50%_50%_50%] bg-[#2f9bd8] rotate-45" />
  if (kind === 'spark') return <span className="block size-1.5 rounded-full bg-orange" />
  return <span className="font-mono text-[0.85rem] font-bold text-[#d9662b]">{kind}</span>
}

/** One tool: its emblem spins in, becomes the logo, and the logo keeps moving in character. */
export function ToolTile({ name, index }: { name: string; index: number }) {
  const terms = useText().terms
  const { prop: Prop, move, bits } = stories[name] ?? plain
  return (
    <li className="tool flex w-[4.9rem] flex-col items-center gap-2.5 text-center sm:w-[6.2rem] lg:w-[5.4rem] lg:gap-1.5" style={{ '--i': index } as React.CSSProperties}>
      <span className="relative grid size-[4.1rem] lg:size-[3.7rem] place-items-center rounded-2xl bg-milk text-ink shadow-[0_1px_0_rgb(0_0_0/0.08),0_10px_24px_-14px_rgb(0_0_0/0.5)]">
        <span aria-hidden="true" className="tool-prop absolute inset-0 grid place-items-center">
          {Prop === 'bean' ? <Bean className="size-11" /> : <Prop className="size-8" strokeWidth={1.5} />}
        </span>
        <span className="tool-mark grid place-items-center">
          <span className={`block move-${move}`}><TechIcon name={name} className="size-9" /></span>
        </span>
        {bits?.map((b, i) => (
          <span key={i} aria-hidden="true" className="tool-bit absolute top-0 left-1/2" style={{ '--b': i, '--x': `${(i - (bits.length - 1) / 2) * 1.15}rem` } as React.CSSProperties}>
            <Particle kind={b} />
          </span>
        ))}
      </span>
      <span className="text-[0.85rem] leading-tight font-medium lg:text-[0.8rem]">{terms[name] ?? name}</span>
    </li>
  )
}
