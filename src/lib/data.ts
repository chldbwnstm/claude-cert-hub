// Loads the verified JSON under src/data (see scripts/validate-data.mjs for the schema)
// and exposes it per language.
import certsJson from '../data/certs.json'
import coursesJson from '../data/courses.json'
import policiesJson from '../data/policies.json'
import type { Lang } from '../i18n/ui'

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
  audienceEn: string
  feeUsd: number
  items: number
  durationMin: number
  passingScore: number
  scoreScale: string
  validityMonths: number | null
  questionFormatKo: string
  questionFormatEn: string
  scenarioNoteKo: string | null
  scenarioNoteEn: string | null
  recommendedExperienceKo: string
  recommendedExperienceEn: string
  prerequisitesKo: string
  prerequisitesEn: string
  countsTowardPartnerTier: boolean | null
  domains: Domain[]
  officialPrep: {
    title: string
    url: string
    lessons: number | null
    minutes: number | null
    noteKo: string | null
    noteEn: string | null
  } | null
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
  summaryEn: string
  free: boolean
  certificate: boolean | null
  relevantCerts: CertCode[]
}

export type Category = 'platform' | 'question-bank' | 'course' | 'guide' | 'github' | 'article' | 'community' | 'tool'
export type Pricing = 'free' | 'freemium' | 'trial' | 'paid'

export interface Resource {
  id: string
  name: string
  nameEn: string | null
  url: string
  category: Category
  certs: CertCode[]
  pricing: Pricing
  priceNote: string
  priceNoteEn: string
  questionCount: number | null
  languages: string[]
  operator: string | null
  operatorEn: string | null
  signupRequired: boolean | null
  summary: string
  summaryEn: string
  highlights: string[]
  highlightsEn: string[]
  caution: string | null
  cautionEn: string | null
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
  eventEn: string
  source: string
}

export interface Policies {
  eligibilityKo: string[]
  eligibilityEn: string[]
  registrationStepsKo: string[]
  registrationStepsEn: string[]
  retakeKo: string[]
  retakeEn: string[]
  cancellationKo: string
  cancellationEn: string
  renewalKo: string
  renewalEn: string
  languageKo: string
  languageEn: string
  deliveryKo: string
  deliveryEn: string
  resultsKo: string | null
  resultsEn: string | null
  idRequirementsKo: string | null
  idRequirementsEn: string | null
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

// Directory order: reachable first, then by category, Korean material first (Korean edition only),
// entries without a caution first, then broader exam coverage, then size (stars or question count).
function compareResources(lang: Lang) {
  return (a: Resource, b: Resource) =>
    STATUS_ORDER[a.status] - STATUS_ORDER[b.status] ||
    CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) ||
    (lang === 'ko' ? Number(isKorean(b)) - Number(isKorean(a)) : 0) ||
    Number(Boolean(a.caution)) - Number(Boolean(b.caution)) ||
    b.certs.length - a.certs.length ||
    (b.stars ?? b.questionCount ?? 0) - (a.stars ?? a.questionCount ?? 0) ||
    a.name.localeCompare(b.name)
}

const resourceModules = import.meta.glob<{ default: { resources: Resource[] } }>('../data/resources/*.json', {
  eager: true,
})
const allResources: Resource[] = Object.values(resourceModules).flatMap((m) => m.default.resources)

const sorted: Record<Lang, Resource[]> = {
  ko: allResources.slice().sort(compareResources('ko')),
  en: allResources.slice().sort(compareResources('en')),
}

export const resourcesIn = (lang: Lang) => sorted[lang]
export const resourceCount = allResources.length
export const resourcesFor = (code: CertCode, lang: Lang) => sorted[lang].filter((r) => r.certs.includes(code))

// ---- per-language text ----

export const certText = (c: Cert, lang: Lang) =>
  lang === 'en'
    ? {
        audience: c.audienceEn,
        questionFormat: c.questionFormatEn,
        scenarioNote: c.scenarioNoteEn,
        recommendedExperience: c.recommendedExperienceEn,
        prerequisites: c.prerequisitesEn,
        prepNote: c.officialPrep?.noteEn ?? null,
      }
    : {
        audience: c.audienceKo,
        questionFormat: c.questionFormatKo,
        scenarioNote: c.scenarioNoteKo,
        recommendedExperience: c.recommendedExperienceKo,
        prerequisites: c.prerequisitesKo,
        prepNote: c.officialPrep?.noteKo ?? null,
      }

export const domainName = (d: Domain, lang: Lang) => (lang === 'en' ? d.nameEn : d.nameKo)

export const courseSummary = (c: Course, lang: Lang) => (lang === 'en' ? c.summaryEn : c.summaryKo)

export const resourceText = (r: Resource, lang: Lang) =>
  lang === 'en'
    ? {
        name: r.nameEn ?? r.name,
        operator: r.operatorEn ?? r.operator,
        summary: r.summaryEn,
        highlights: r.highlightsEn,
        priceNote: r.priceNoteEn,
        caution: r.cautionEn,
      }
    : {
        name: r.name,
        operator: r.operator,
        summary: r.summary,
        highlights: r.highlights,
        priceNote: r.priceNote,
        caution: r.caution,
      }

export const policyText = (lang: Lang) => {
  const p = policies
  const en = lang === 'en'
  return {
    eligibility: en ? p.eligibilityEn : p.eligibilityKo,
    registrationSteps: en ? p.registrationStepsEn : p.registrationStepsKo,
    retake: en ? p.retakeEn : p.retakeKo,
    cancellation: en ? p.cancellationEn : p.cancellationKo,
    renewal: en ? p.renewalEn : p.renewalKo,
    language: en ? p.languageEn : p.languageKo,
    delivery: en ? p.deliveryEn : p.deliveryKo,
    results: en ? p.resultsEn : p.resultsKo,
    idRequirements: en ? p.idRequirementsEn : p.idRequirementsKo,
    timeline: p.timeline.map((t) => ({ date: t.date, event: en ? t.eventEn : t.eventKo, source: t.source })),
    sources: p.sources,
  }
}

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

export const shortName = (cert: Cert) => cert.nameEn.replace('Claude Certified ', '')
