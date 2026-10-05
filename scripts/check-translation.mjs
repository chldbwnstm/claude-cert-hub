#!/usr/bin/env node
// Flags Korean/English field pairs whose numbers (10 and above) don't match, a cheap way to catch
// translation slips such as a changed price, count or date. Prints warnings; exits 1 only with --strict.
//   node scripts/check-translation.mjs [--strict] [file ...]
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname, resolve, relative, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DATA = join(ROOT, 'src', 'data')
const args = process.argv.slice(2)
const strict = args.includes('--strict')
const only = args.filter((a) => a !== '--strict').map((f) => resolve(f))

function numbers(text, lang) {
  let t = String(text)
  let prev
  do {
    prev = t
    t = t.replace(/(\d),(\d{3})/g, '$1$2')
  } while (t !== prev)
  // Korean dates name the month with a number; English spells it out.
  if (lang === 'ko') t = t.replace(/\d{1,2}월/g, ' ')
  return new Set((t.match(/\d+(?:\.\d+)?/g) || []).map(Number).filter((n) => n >= 10))
}

const warnings = []
function compare(where, ko, en) {
  if (ko == null || en == null) return
  const a = numbers(ko, 'ko')
  const b = numbers(en, 'en')
  const missing = [...a].filter((n) => !b.has(n))
  const extra = [...b].filter((n) => !a.has(n))
  if (missing.length || extra.length)
    warnings.push(`${where}: ${missing.length ? `missing in English ${missing.join(', ')}` : ''}${missing.length && extra.length ? '; ' : ''}${extra.length ? `only in English ${extra.join(', ')}` : ''}\n    ko: ${ko}\n    en: ${en}`)
}
const pairArrays = (where, a, b) => (a || []).forEach((x, i) => compare(`${where}[${i}]`, x, (b || [])[i]))

const files = [
  join(DATA, 'certs.json'),
  join(DATA, 'courses.json'),
  join(DATA, 'policies.json'),
  ...readdirSync(join(DATA, 'resources'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => join(DATA, 'resources', f)),
].filter((f) => only.length === 0 || only.includes(f))

for (const file of files) {
  const rel = relative(ROOT, file)
  const data = JSON.parse(readFileSync(file, 'utf8'))
  const name = basename(file)
  if (name === 'certs.json') {
    for (const c of data.certs) {
      const w = `${rel} ${c.code}`
      for (const f of ['audience', 'questionFormat', 'scenarioNote', 'recommendedExperience', 'prerequisites'])
        compare(`${w}.${f}`, c[`${f}Ko`], c[`${f}En`])
      if (c.officialPrep) compare(`${w}.officialPrep.note`, c.officialPrep.noteKo, c.officialPrep.noteEn)
    }
  } else if (name === 'courses.json') {
    for (const c of data.courses) compare(`${rel} ${c.id}.summary`, c.summaryKo, c.summaryEn)
  } else if (name === 'policies.json') {
    for (const f of ['eligibility', 'registrationSteps', 'retake']) pairArrays(`${rel} ${f}`, data[`${f}Ko`], data[`${f}En`])
    for (const f of ['cancellation', 'renewal', 'language', 'delivery', 'results', 'idRequirements'])
      compare(`${rel} ${f}`, data[`${f}Ko`], data[`${f}En`])
    data.timeline.forEach((t) => compare(`${rel} timeline ${t.date}`, t.eventKo, t.eventEn))
  } else {
    for (const r of data.resources) {
      const w = `${rel} ${r.id}`
      compare(`${w}.summary`, r.summary, r.summaryEn)
      compare(`${w}.priceNote`, r.priceNote, r.priceNoteEn)
      compare(`${w}.caution`, r.caution, r.cautionEn)
      if (r.nameEn) compare(`${w}.name`, r.name, r.nameEn)
      pairArrays(`${w}.highlights`, r.highlights, r.highlightsEn)
    }
  }
}

if (warnings.length) {
  console.log(`${warnings.length} number mismatch(es) between Korean and English. Fix each one, or make sure the difference is intended (e.g. a number written out as a word):\n`)
  console.log(warnings.map((w) => `- ${w}`).join('\n'))
  process.exit(strict ? 1 : 0)
}
console.log(`OK: numbers match in ${files.length} file(s).`)
