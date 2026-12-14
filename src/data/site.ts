/**
 * Links, tools, art and dates. The words, in four languages, are in src/i18n (en, fr, ar, ru).
 * A link set to null is hidden on the site, so nothing ever points to a dead page.
 */

export const person = {
  name: 'Ayoub Ait Lhaimer',
  email: 'ayoubaitlhaimer500@gmail.com',
  whatsapp: 'https://wa.me/212621192855',
  // Any profile set to null disappears from the header and the contact section.
  github: 'https://github.com/aitlhaimerayoub' as string | null,
  linkedin: 'https://www.linkedin.com/in/ayoub-ait-lhaimer-553603325/' as string | null,
  instagram: 'https://www.instagram.com/ayoublhaimer/' as string | null,
}

/** The CV in each language, in public/. Their text is in cv/. */
export const cvs = [
  { lang: 'fr', name: 'Français', file: 'Ayoub-Ait-Lhaimer-CV-FR.pdf' },
  { lang: 'en', name: 'English', file: 'Ayoub-Ait-Lhaimer-CV-EN.pdf' },
  { lang: 'ar', name: 'العربية', file: 'Ayoub-Ait-Lhaimer-CV-AR.pdf' },
]

/** Page order. Labels come from src/i18n. */
export const sections = ['about', 'experience', 'expertise', 'work', 'studies', 'skills', 'contact'] as const

export const greetings = [
  { word: 'مرحبا', lang: 'ar' },
  { word: 'Bonjour', lang: 'fr' },
  { word: 'Hello', lang: 'en' },
  { word: 'Привет', lang: 'ru' },
]

/** One list per item of `expertise.items` in src/i18n. */
export const expertiseTools = [
  ['UML', 'Agile / Scrum', 'Git', 'CI/CD'],
  ['Angular', 'TypeScript', 'HTML', 'CSS'],
  ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL'],
  ['Ads management', 'Meta Ads', 'Google Ads', 'Needs analysis'],
  ['Qualification', 'Offer presentation', 'Sales follow-up', 'Client support'],
  ['Multi-role access', 'Dashboards', 'Workflows', 'Integrations'],
]

export type Project = {
  id: string
  year: string
  stack: string[]
  art: { name: string; widths: number[]; ratio: number; position: string; credit: string }
  tone: 'orange' | 'paper' | 'blue'
  diagram?: boolean
  live: string | null
  github: string | null
}

/** Title and text of each project: `work.projects` in src/i18n, in the same order. */
export const projects: Project[] = [
  {
    id: 'restaurant', year: '2025', stack: ['Java', 'Spring Boot', 'Spring Security', 'Angular', 'MySQL', 'Git'],
    art: { name: 'still', widths: [800, 1400, 2000], ratio: 1.3287, position: '35% 70%', credit: 'Luis Meléndez, Still Life with Oranges and Walnuts, 1772' },
    tone: 'orange', live: null, github: null,
  },
  {
    id: 'wholesale', year: '2024', stack: ['Java', 'Spring Boot', 'Spring Security', 'Angular', 'MySQL', 'UML'],
    art: { name: 'grove', widths: [800, 1400, 2000], ratio: 1.4463, position: '45% 60%', credit: 'Winslow Homer, Orange Trees and Gate, 1885' },
    tone: 'paper', live: null, github: null,
  },
  {
    id: 'express-food', year: '2023', stack: ['UML', 'Use cases', 'Class modelling', 'Relational design'],
    art: { name: 'festival', widths: [800, 1400, 2400], ratio: 2.4474, position: '74% 60%', credit: 'Lawrence Alma-Tadema, The Vintage Festival, 1870' },
    tone: 'blue', diagram: true, live: null, github: null,
  },
]

/** One painting per item of `studies.items` in src/i18n. */
export const studyArt = [
  { name: 'astronomer', ratio: 0.8803, position: '50% 36%', credit: 'Johannes Vermeer, The Astronomer, 1668', veil: 0.5 },
  { name: 'orrery', ratio: 1.4243, position: '70% 45%', credit: 'Joseph Wright of Derby, A Philosopher Lecturing on the Orrery, 1766', veil: 0.55 },
  { name: 'maslenitsa', ratio: 2.1453, position: '62% 50%', credit: 'Boris Kustodiev, Shrovetide, 1916', veil: 0.7 },
  { name: 'athens', ratio: 1.7778, position: '50% 60%', credit: 'Raphael, The School of Athens, 1511', veil: 0.74 },
]

/** One list per name in `skills.groups` in src/i18n. */
export const skills = [
  ['Java', 'TypeScript', 'JavaScript', 'Kotlin', 'SQL', 'HTML', 'CSS'],
  ['Spring Boot', 'Angular', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Angular Material', 'Bootstrap'],
  ['MySQL', 'PostgreSQL', 'Oracle', 'SQL Server', 'H2'],
  ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'Docker', 'Maven', 'Postman', 'Jira', 'CI/CD'],
  ['SaaS sales', 'Digital services', 'Ads management', 'Needs qualification', 'Offer presentation', 'Client follow-up'],
  ['UML', 'Merise', 'REST', 'Scrum', 'DevOps'],
]

export const artCredits = [
  'Louis-François Roubiliac, Isaac Newton, 1755, Trinity College, Cambridge (photo c. 1860, public domain)',
  'Antonio Canova, Terpsichore Lyran, 1816, Cleveland Museum of Art (CC0)',
  'Jacques-Louis David, The Death of Socrates (detail), 1787',
  'Lawrence Alma-Tadema, A Coign of Vantage, 1895',
  ...projects.map((p) => p.art.credit),
  ...studyArt.map((a) => a.credit),
]
