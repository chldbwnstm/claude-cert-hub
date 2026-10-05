#!/usr/bin/env node
// Validates the JSON data the site is built from.
//   node scripts/validate-data.mjs              -> every file under src/data
//   node scripts/validate-data.mjs <file> ...   -> only those files (cross-file checks still run)
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname, resolve, relative, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DATA = join(ROOT, 'src', 'data')
const RES_DIR = join(DATA, 'resources')

const CERTS = ['CCAO-F', 'CCDV-F', 'CCAR-F', 'CCAR-P']
const CATEGORIES = ['platform', 'question-bank', 'course', 'guide', 'github', 'article', 'community', 'tool']
const PRICING = ['free', 'freemium', 'trial', 'paid']
const STATUS = ['live', 'unreachable', 'moved']
const HANGUL = /[가-힣]/

const errors = []
let current = ''
const fail = (path, msg) => errors.push(`${current}: ${path}: ${msg}`)

const isStr = (v) => typeof v === 'string' && v.trim() !== ''
const isKo = (v) => isStr(v) && HANGUL.test(v)
// English text may quote a Korean title, but must be mostly English.
const hangulShare = (v) => (v.match(/[가-힣]/g) || []).length / Math.max(1, v.replace(/\s/g, '').length)
const isEn = (v) => isStr(v) && /[A-Za-z]/.test(v) && hangulShare(v) < 0.3
const enText = (max) => (v) => isEn(v) && v.length <= max
const isUrl = (v) => isStr(v) && /^https?:\/\/\S+$/.test(v)
const isDate = (v) => isStr(v) && /^\d{4}-\d{2}(-\d{2})?$/.test(v)
const isInt = (v) => Number.isInteger(v) && v >= 0
const orNull = (check) => (v) => v === null || check(v)
const arrayOf = (check, { min = 0, max = Infinity } = {}) => (v) =>
  Array.isArray(v) && v.length >= min && v.length <= max && v.every(check)
const kebab = (v) => isStr(v) && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v)
const certList = (v) => Array.isArray(v) && v.every((c) => CERTS.includes(c)) && new Set(v).size === v.length

// Each spec maps key -> [check, description]. Every key is required; unknown keys are errors.
function checkObject(obj, path, spec) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return fail(path, 'must be an object')
  for (const [key, [check, desc]] of Object.entries(spec)) {
    if (!(key in obj)) fail(path, `missing key "${key}" (${desc})`)
    else if (!check(obj[key])) fail(`${path}.${key}`, `expected ${desc}, got ${JSON.stringify(obj[key])}`)
  }
  for (const key of Object.keys(obj)) if (!(key in spec)) fail(path, `unknown key "${key}"`)
}

const RESOURCE = {
  id: [kebab, 'kebab-case id'],
  name: [isStr, 'non-empty string'],
  url: [isUrl, 'http(s) URL'],
  category: [(v) => CATEGORIES.includes(v), `one of ${CATEGORIES.join('|')}`],
  certs: [certList, `array of ${CERTS.join('|')} without duplicates (empty if not cert-specific)`],
  pricing: [(v) => PRICING.includes(v), `one of ${PRICING.join('|')}`],
  priceNote: [(v) => isKo(v) && v.length <= 60, 'Korean price label, <= 60 chars'],
  questionCount: [orNull(isInt), 'integer or null'],
  languages: [arrayOf((l) => /^[a-z]{2}$/.test(l), { min: 1 }), 'non-empty array of ISO 639-1 codes'],
  operator: [orNull(isStr), 'string or null'],
  signupRequired: [orNull((v) => typeof v === 'boolean'), 'boolean or null'],
  summary: [(v) => isKo(v) && v.length <= 140, 'one Korean sentence, <= 140 chars'],
  highlights: [arrayOf((h) => isKo(h) && h.length <= 80, { min: 1, max: 5 }), '1-5 Korean phrases, each <= 80 chars'],
  caution: [orNull(isKo), 'Korean string or null'],
  nameEn: [orNull(enText(160)), 'English display name, or null when name is already English'],
  operatorEn: [orNull(isEn), 'English/romanized operator, or null when operator needs no translation'],
  summaryEn: [enText(240), 'one English sentence, <= 240 chars'],
  highlightsEn: [arrayOf(enText(120), { min: 1, max: 5 }), '1-5 English phrases, each <= 120 chars'],
  priceNoteEn: [enText(90), 'English price label, <= 90 chars'],
  cautionEn: [orNull(isEn), 'English string or null'],
  stars: [orNull(isInt), 'integer or null'],
  updated: [orNull(isDate), 'YYYY-MM or YYYY-MM-DD or null'],
  status: [(v) => STATUS.includes(v), `one of ${STATUS.join('|')}`],
  verifiedAt: [isDate, 'YYYY-MM-DD'],
  sources: [arrayOf(isUrl, { min: 1 }), 'non-empty array of URLs'],
  notes: [orNull(isStr), 'string or null'],
}

const DOMAIN = {
  nameEn: [isStr, 'English domain name'],
  nameKo: [isKo, 'Korean domain name'],
  weight: [(v) => typeof v === 'number' && v > 0 && v <= 100, 'percentage number'],
}

const PREP = {
  title: [isStr, 'course title'],
  url: [isUrl, 'URL'],
  lessons: [orNull(isInt), 'integer or null'],
  minutes: [orNull(isInt), 'integer or null'],
  noteKo: [orNull(isKo), 'Korean string or null'],
  noteEn: [orNull(isEn), 'English string or null (null exactly when noteKo is null)'],
}

const CERT = {
  code: [(v) => CERTS.includes(v), CERTS.join('|')],
  slug: [kebab, 'lowercase code, e.g. ccar-f'],
  nameEn: [isStr, 'official English name'],
  nameKo: [isKo, 'Korean short name'],
  track: [(v) => ['Associate', 'Developer', 'Architect'].includes(v), 'Associate|Developer|Architect'],
  level: [(v) => ['Foundations', 'Professional'].includes(v), 'Foundations|Professional'],
  audienceKo: [isKo, 'Korean sentence'],
  audienceEn: [isEn, 'English sentence'],
  feeUsd: [(v) => typeof v === 'number' && v >= 0, 'number'],
  items: [isInt, 'integer'],
  durationMin: [isInt, 'integer minutes'],
  passingScore: [isInt, 'integer, e.g. 720'],
  scoreScale: [isStr, 'e.g. 100-1000'],
  validityMonths: [orNull(isInt), 'integer or null'],
  questionFormatKo: [isKo, 'Korean description of item types'],
  questionFormatEn: [isEn, 'English description of item types'],
  scenarioNoteKo: [orNull(isKo), 'Korean string or null'],
  scenarioNoteEn: [orNull(isEn), 'English string or null (null exactly when scenarioNoteKo is null)'],
  recommendedExperienceKo: [isKo, 'Korean string'],
  recommendedExperienceEn: [isEn, 'English string'],
  prerequisitesKo: [isKo, 'Korean string, e.g. 없음'],
  prerequisitesEn: [isEn, 'English string'],
  countsTowardPartnerTier: [orNull((v) => typeof v === 'boolean'), 'boolean or null'],
  domains: [arrayOf((d) => d && typeof d === 'object', { min: 1 }), 'array of domain objects'],
  officialPrep: [(v) => v === null || (v && typeof v === 'object'), 'object or null'],
  recommendedCourseIds: [arrayOf(kebab), 'array of course ids from courses.json'],
  examGuideUrl: [orNull(isUrl), 'URL or null'],
  examGuideVersion: [orNull(isStr), 'string or null'],
  sources: [arrayOf(isUrl, { min: 1 }), 'non-empty array of URLs'],
}

const COURSE = {
  id: [kebab, 'kebab-case id'],
  title: [isStr, 'official course title'],
  url: [isUrl, 'URL'],
  provider: [isStr, 'e.g. Anthropic Academy'],
  minutes: [orNull(isInt), 'integer or null'],
  summaryKo: [(v) => isKo(v) && v.length <= 160, 'Korean sentence, <= 160 chars'],
  summaryEn: [enText(260), 'English sentence, <= 260 chars'],
  free: [(v) => typeof v === 'boolean', 'boolean'],
  certificate: [orNull((v) => typeof v === 'boolean'), 'boolean or null'],
  relevantCerts: [certList, `array of ${CERTS.join('|')}`],
}

const TIMELINE = {
  date: [isDate, 'YYYY-MM or YYYY-MM-DD'],
  eventKo: [isKo, 'Korean sentence'],
  eventEn: [isEn, 'English sentence'],
  source: [isUrl, 'URL'],
}

const POLICIES = {
  eligibilityKo: [arrayOf(isKo, { min: 1 }), 'array of Korean sentences'],
  eligibilityEn: [arrayOf(isEn, { min: 1 }), 'array of English sentences, same length as eligibilityKo'],
  registrationStepsKo: [arrayOf(isKo, { min: 1 }), 'array of Korean steps'],
  registrationStepsEn: [arrayOf(isEn, { min: 1 }), 'array of English steps, same length as registrationStepsKo'],
  retakeKo: [arrayOf(isKo, { min: 1 }), 'array of Korean sentences'],
  retakeEn: [arrayOf(isEn, { min: 1 }), 'array of English sentences, same length as retakeKo'],
  cancellationKo: [isKo, 'Korean string'],
  cancellationEn: [isEn, 'English string'],
  renewalKo: [isKo, 'Korean string'],
  renewalEn: [isEn, 'English string'],
  languageKo: [isKo, 'Korean string'],
  languageEn: [isEn, 'English string'],
  deliveryKo: [isKo, 'Korean string'],
  deliveryEn: [isEn, 'English string'],
  resultsKo: [orNull(isKo), 'Korean string or null'],
  resultsEn: [orNull(isEn), 'English string or null (null exactly when resultsKo is null)'],
  idRequirementsKo: [orNull(isKo), 'Korean string or null'],
  idRequirementsEn: [orNull(isEn), 'English string or null (null exactly when idRequirementsKo is null)'],
  timeline: [arrayOf((t) => t && typeof t === 'object'), 'array of timeline objects'],
  sources: [arrayOf(isUrl, { min: 1 }), 'non-empty array of URLs'],
}

// Korean and English versions must line up: same list lengths, and null in the same places.
function checkParity(obj, path, pairs) {
  if (!obj || typeof obj !== 'object') return
  for (const [ko, en] of pairs) {
    const a = obj[ko]
    const b = obj[en]
    if (Array.isArray(a) && Array.isArray(b) && a.length !== b.length)
      fail(path, `${en} has ${b.length} item(s) but ${ko} has ${a.length}`)
    if ((a === null) !== (b === null)) fail(path, `${en} must be null exactly when ${ko} is null`)
  }
}

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch (e) {
    fail('(file)', `cannot parse JSON: ${e.message}`)
    return null
  }
}

function validateResources(file) {
  const data = readJson(file)
  if (!data) return []
  if (!data || typeof data !== 'object' || !Array.isArray(data.resources) || Object.keys(data).length !== 1)
    return fail('(root)', 'must be exactly { "resources": [ ... ] }'), []
  data.resources.forEach((r, i) => {
    const path = `resources[${i}]${r && r.id ? ` (${r.id})` : ''}`
    checkObject(r, path, RESOURCE)
    checkParity(r, path, [
      ['highlights', 'highlightsEn'],
      ['caution', 'cautionEn'],
    ])
    if (r && HANGUL.test(String(r.name)) && !r.nameEn) fail(path, 'name contains Korean, so nameEn is required')
    if (r && r.operator && HANGUL.test(r.operator) && !r.operatorEn)
      fail(path, 'operator contains Korean, so operatorEn is required')
    if (r && r.category === 'github') {
      if (!isInt(r.stars)) fail(path, 'github entries need an integer "stars"')
      if (!String(r.url).startsWith('https://github.com/')) fail(path, 'github entries need a https://github.com/ url')
    }
  })
  return data.resources
}

function validateCerts(file, courseIds) {
  const data = readJson(file)
  if (!data) return
  checkObject(data, '(root)', { asOf: [isDate, 'YYYY-MM-DD'], certs: [Array.isArray, 'array'] })
  if (!Array.isArray(data.certs)) return
  const codes = data.certs.map((c) => c && c.code)
  for (const code of CERTS) if (!codes.includes(code)) fail('certs', `missing ${code}`)
  data.certs.forEach((c, i) => {
    const path = `certs[${i}]${c && c.code ? ` (${c.code})` : ''}`
    checkObject(c, path, CERT)
    if (!c) return
    if (c.slug !== String(c.code).toLowerCase()) fail(path, 'slug must equal lowercase code')
    if (Array.isArray(c.domains)) {
      c.domains.forEach((d, j) => checkObject(d, `${path}.domains[${j}]`, DOMAIN))
      const sum = c.domains.reduce((s, d) => s + (Number(d && d.weight) || 0), 0)
      if (sum < 98 || sum > 102) fail(`${path}.domains`, `weights sum to ${sum}, expected ~100`)
    }
    checkParity(c, path, [['scenarioNoteKo', 'scenarioNoteEn']])
    if (c.officialPrep) {
      checkObject(c.officialPrep, `${path}.officialPrep`, PREP)
      checkParity(c.officialPrep, `${path}.officialPrep`, [['noteKo', 'noteEn']])
    }
    if (courseIds && Array.isArray(c.recommendedCourseIds))
      for (const id of c.recommendedCourseIds)
        if (!courseIds.has(id)) fail(`${path}.recommendedCourseIds`, `"${id}" is not an id in courses.json`)
  })
}

function validateCourses(file) {
  const data = readJson(file)
  if (!data) return null
  checkObject(data, '(root)', { courses: [Array.isArray, 'array'] })
  if (!Array.isArray(data.courses)) return null
  const ids = new Set()
  data.courses.forEach((c, i) => {
    checkObject(c, `courses[${i}]${c && c.id ? ` (${c.id})` : ''}`, COURSE)
    if (c && ids.has(c.id)) fail(`courses[${i}]`, `duplicate id "${c.id}"`)
    if (c) ids.add(c.id)
  })
  return ids
}

function validatePolicies(file) {
  const data = readJson(file)
  if (!data) return
  checkObject(data, '(root)', POLICIES)
  checkParity(data, '(root)', [
    ['eligibilityKo', 'eligibilityEn'],
    ['registrationStepsKo', 'registrationStepsEn'],
    ['retakeKo', 'retakeEn'],
    ['resultsKo', 'resultsEn'],
    ['idRequirementsKo', 'idRequirementsEn'],
  ])
  if (Array.isArray(data.timeline)) data.timeline.forEach((t, i) => checkObject(t, `timeline[${i}]`, TIMELINE))
}

const normUrl = (u) => String(u).toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '')

const requested = process.argv.slice(2).map((f) => resolve(f))
const resourceFiles = existsSync(RES_DIR)
  ? readdirSync(RES_DIR).filter((f) => f.endsWith('.json')).map((f) => join(RES_DIR, f))
  : []
const wanted = (file) => requested.length === 0 || requested.includes(file)

let checked = 0
const coursesFile = join(DATA, 'courses.json')
let courseIds = null
if (existsSync(coursesFile)) {
  current = relative(ROOT, coursesFile)
  const ids = validateCourses(coursesFile)
  courseIds = ids
  if (wanted(coursesFile)) checked++
  else errors.length = 0 // only report courses.json problems when asked; ids are still used below
}
for (const [name, fn] of [['certs.json', (f) => validateCerts(f, courseIds)], ['policies.json', validatePolicies]]) {
  const file = join(DATA, name)
  if (existsSync(file) && wanted(file)) {
    current = relative(ROOT, file)
    fn(file)
    checked++
  }
}

// Resource files: validate requested ones, but check ids/urls across every file.
const seenIds = new Map()
const seenUrls = new Map()
for (const file of resourceFiles) {
  current = relative(ROOT, file)
  const before = errors.length
  const list = validateResources(file)
  if (!wanted(file)) errors.length = before
  else checked++
  for (const r of list) {
    if (!r || !r.id) continue
    const where = basename(file)
    if (seenIds.has(r.id) && seenIds.get(r.id) !== where) fail(r.id, `id also used in ${seenIds.get(r.id)}`)
    else if (seenIds.has(r.id)) fail(r.id, 'duplicate id in the same file')
    seenIds.set(r.id, where)
    const u = normUrl(r.url)
    if (seenUrls.has(u)) fail(r.id, `url duplicates "${seenUrls.get(u)}"`)
    seenUrls.set(u, r.id)
  }
}

for (const file of requested) if (!existsSync(file)) errors.push(`${relative(ROOT, file)}: file not found`)

if (errors.length) {
  console.error(`FAILED: ${errors.length} problem(s)\n` + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}
console.log(`OK: ${checked} file(s) valid; ${seenIds.size} resource entries across ${resourceFiles.length} file(s).`)
