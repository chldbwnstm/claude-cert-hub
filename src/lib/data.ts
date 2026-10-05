// Loads the verified JSON under src/data (see scripts/validate-data.mjs for the schema).
import certsJson from '../data/certs.json'
import coursesJson from '../data/courses.json'
import policiesJson from '../data/policies.json'

export type CertCode = 'CCAO-F' | 'CCDV-F' | 'CCAR-F' | 'CCAR-P'
export const CERT_ORDER: CertCode[] = ['CCAO-F', 'CCDV-F', 'CCAR-F', 'CCAR-P']

export interface Domain {
  nameEn: string
  nameKo: string
  weight: number
}

export interface Cert {
  code: CertCode
  slug: string
  nameEn: string
  nameKo: string
  track: 'Associate' | 'Developer' | 'Architect'
  level: 'Foundations' | 'Professional'
  audienceKo: string
  feeUsd: number
  items: number
  durationMin: number
  passingScore: number
  scoreScale: string
  validityMonths: number | null
  questionFormatKo: string
  scenarioNoteKo: string | null
  recommendedExperienceKo: string
  prerequisitesKo: string
  countsTowardPartnerTier: boolean | null
  domains: Domain[]
  officialPrep: { title: string; url: string; lessons: number | null; minutes: number | null; noteKo: string | null } | null
  recommendedCourseIds: string[]
  examGuideUrl: string | null
  examGuideVersion: string | null
  sources: string[]
}

export interface Course {
  id: string
  title: string
  url: string
  provider: string
  minutes: number | null
  summaryKo: string
  free: boolean
  certificate: boolean | null
  relevantCerts: CertCode[]
}

export type Category = 'platform' | 'question-bank' | 'course' | 'guide' | 'github' | 'article' | 'community' | 'tool'
export type Pricing = 'free' | 'freemium' | 'trial' | 'paid'

export interface Resource {
  id: string
  name: string
  url: string
  category: Category
  certs: CertCode[]
  pricing: Pricing
  priceNote: string
  questionCount: number | null
  languages: string[]
  operator: string | null
  signupRequired: boolean | null
  summary: string
  highlights: string[]
  caution: string | null
  stars: number | null
  updated: string | null
  status: 'live' | 'unreachable' | 'moved'
  verifiedAt: string
  sources: string[]
  notes: string | null
}

export interface TimelineEvent {
  date: string
  eventKo: string
  source: string
}

export interface Policies {
  eligibilityKo: string[]
  registrationStepsKo: string[]
  retakeKo: string[]
  cancellationKo: string
  renewalKo: string
  languageKo: string
  deliveryKo: string
  resultsKo: string | null
  idRequirementsKo: string | null
  timeline: TimelineEvent[]
  sources: string[]
}

export const asOf: string = certsJson.asOf

export const certs: Cert[] = (certsJson.certs as Cert[])
  .slice()
  .sort((a, b) => CERT_ORDER.indexOf(a.code) - CERT_ORDER.indexOf(b.code))

export const courses: Course[] = coursesJson.courses as Course[]
export const courseById = new Map(courses.map((c) => [c.id, c]))

export const policies: Policies = {
  ...(policiesJson as Policies),
  timeline: (policiesJson as Policies).timeline.slice().sort((a, b) => a.date.localeCompare(b.date)),
}

export const CATEGORY_ORDER: Category[] = [
  'platform',
  'question-bank',
  'guide',
  'course',
  'github',
  'tool',
  'article',
  'community',
]
const STATUS_ORDER = { live: 0, moved: 1, unreachable: 2 }

export const isKorean = (r: Resource) => r.languages.includes('ko')

// Directory order: reachable first, then by category, Korean material first, entries without
// a caution first, then broader exam coverage, then size (stars or question count).
function compareResources(a: Resource, b: Resource) {
  return (
    STATUS_ORDER[a.status] - STATUS_ORDER[b.status] ||
    CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) ||
    Number(isKorean(b)) - Number(isKorean(a)) ||
    Number(Boolean(a.caution)) - Number(Boolean(b.caution)) ||
    b.certs.length - a.certs.length ||
    (b.stars ?? b.questionCount ?? 0) - (a.stars ?? a.questionCount ?? 0) ||
    a.name.localeCompare(b.name)
  )
}

const resourceModules = import.meta.glob<{ default: { resources: Resource[] } }>('../data/resources/*.json', {
  eager: true,
})

export const resources: Resource[] = Object.values(resourceModules)
  .flatMap((m) => m.default.resources)
  .sort(compareResources)

export const resourcesFor = (code: CertCode) => resources.filter((r) => r.certs.includes(code))

// Sum of the durations Anthropic lists for an exam's recommended courses plus its prep course.
export function officialStudyMinutes(cert: Cert) {
  const courseMinutes = recommendedCourses(cert).reduce((sum, c) => sum + (c.minutes ?? 0), 0)
  return courseMinutes + (cert.officialPrep?.minutes ?? 0)
}

// Recommended free courses, without the exam's own prep course (shown separately).
export function recommendedCourses(cert: Cert): Course[] {
  return cert.recommendedCourseIds
    .map((id) => courseById.get(id))
    .filter((c): c is Course => Boolean(c) && c!.url !== cert.officialPrep?.url)
}

export const isPrepCourse = (c: Course) => certs.some((cert) => cert.officialPrep?.url === c.url)
