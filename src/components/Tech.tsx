import {
  BarChart3, Blocks, ClipboardCheck, Cloud, Database, FileText, Handshake, Infinity as Loop, LayoutDashboard, Megaphone, MonitorSmartphone, Network,
  Presentation, RefreshCw, Rocket, Share2, Target, UserCheck, Users, Workflow, type LucideIcon,
} from 'lucide-react'

import { useText } from '../lib/i18n'

/** Product logos: files in public/tech (Devicon, MIT, and Simple Icons, CC0). */
const logos: Record<string, string> = {
  Java: 'java', TypeScript: 'typescript', JavaScript: 'javascript', Kotlin: 'kotlin', HTML: 'html5', CSS: 'css3',
  'Spring Boot': 'springboot', 'Spring Security': 'springsecurity', 'Spring Data JPA': 'spring', Angular: 'angular', Hibernate: 'hibernate',
  'Angular Material': 'angularmaterial', Bootstrap: 'bootstrap', MySQL: 'mysql', PostgreSQL: 'postgresql', Oracle: 'oracle',
  'SQL Server': 'microsoftsqlserver', H2: 'h2database', Git: 'git', GitHub: 'github', GitLab: 'gitlab', Bitbucket: 'bitbucket',
  Docker: 'docker', Maven: 'maven', Postman: 'postman', Jira: 'jira', UML: 'unifiedmodelinglanguage', 'Meta Ads': 'meta', 'Google Ads': 'googleads',
}

/** Methods and services have no logo of their own, so they get a plain symbol. */
const symbols: Record<string, LucideIcon> = {
  SQL: Database, 'CI/CD': Rocket, Merise: Network, REST: Share2, Scrum: RefreshCw, 'Agile / Scrum': RefreshCw, DevOps: Loop,
  'SaaS sales': Cloud, 'Digital services': MonitorSmartphone, 'Ads management': Megaphone, 'Needs qualification': Target, 'Needs analysis': Target,
  Qualification: Target, 'Offer presentation': Presentation, 'Client follow-up': Handshake, 'Sales follow-up': Handshake, 'Client support': UserCheck,
  'Multi-role access': Users, Dashboards: LayoutDashboard, Workflows: Workflow, Integrations: Blocks,
  'Use cases': ClipboardCheck, 'Class modelling': Network, 'Relational design': Database, Analytics: BarChart3, Content: FileText,
}

/** Logo of one technology. The name is always written next to it, so it is hidden from screen readers. */
export function TechIcon({ name, className = '' }: { name: string; className?: string }) {
  const file = logos[name]
  if (file) return <img src={`${import.meta.env.BASE_URL}tech/${file}.svg`} alt="" width={32} height={32} loading="lazy" decoding="async" className={`tech shrink-0 object-contain ${className}`} />
  const Symbol = symbols[name]
  return Symbol ? <Symbol aria-hidden="true" strokeWidth={1.5} className={`shrink-0 ${className}`} /> : null
}

/** Row of technologies as light labels, readable on any section colour. */
export function TechList({ items, className = '' }: { items: string[]; className?: string }) {
  const terms = useText().terms
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="inline-flex items-center gap-2 rounded-[4px] bg-milk px-2.5 py-1.5 text-[0.9rem] leading-tight font-semibold text-ink">
          <TechIcon name={t} className="size-5" />
          {terms[t] ?? t}
        </li>
      ))}
    </ul>
  )
}
