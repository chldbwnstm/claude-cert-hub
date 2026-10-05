import type { Category, CertCode, Pricing } from './data'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Site-relative link that respects the deploy base path, e.g. url('certs/') -> /claude-cert-hub/certs/ */
export const url = (path = '') => `${BASE}/${path.replace(/^\//, '')}`

export const SITE_NAME = '클로드 자격증 허브'
export const REPO_URL = 'https://github.com/chldbwnstm/claude-cert-hub'
export const ISSUES_URL = `${REPO_URL}/issues`

export const CATEGORY_LABEL: Record<Category, string> = {
  platform: '학습 플랫폼',
  'question-bank': '문제은행·모의고사',
  guide: '교재·가이드',
  course: '강의·코칭',
  github: 'GitHub 저장소',
  tool: '학습 도구',
  article: '발표문·후기·글',
  community: '커뮤니티',
}

export const PRICING_LABEL: Record<Pricing, string> = {
  free: '무료',
  freemium: '무료 + 유료 옵션',
  trial: '체험 후 유료',
  paid: '유료',
}

export const CERT_SHORT: Record<CertCode, string> = {
  'CCAO-F': 'Associate',
  'CCDV-F': 'Developer',
  'CCAR-F': 'Architect Foundations',
  'CCAR-P': 'Architect Professional',
}

const LANG_LABEL: Record<string, string> = {
  ko: '한국어',
  en: '영어',
  ja: '일본어',
  zh: '중국어',
  es: '스페인어',
  fr: '프랑스어',
  de: '독일어',
  pt: '포르투갈어',
  ru: '러시아어',
  it: '이탈리아어',
  vi: '베트남어',
  tr: '튀르키예어',
  ar: '아랍어',
  he: '히브리어',
  ur: '우르두어',
  uk: '우크라이나어',
  hi: '힌디어',
  id: '인도네시아어',
}

export function languagesLabel(codes: string[]) {
  if (codes.length > 4) return `${codes.length}개 언어${codes.includes('ko') ? '(한국어 포함)' : ''}`
  return codes.map((c) => LANG_LABEL[c] ?? c).join(', ')
}

export const fmtNumber = (n: number) => n.toLocaleString('ko-KR')

export const fmtUsd = (n: number) => `$${n.toLocaleString('en-US')}`

/** 389 -> "약 6.5시간", 45 -> "45분" */
export function fmtMinutes(min: number) {
  if (min < 60) return `${min}분`
  const hours = Math.round(min / 6) / 10
  return `약 ${Number.isInteger(hours) ? hours : hours.toFixed(1)}시간`
}

/** "2026-10-05" -> "2026년 10월 5일", "2026-07" -> "2026년 7월" */
export function fmtDate(date: string) {
  const [y, m, d] = date.split('-').map(Number)
  return d ? `${y}년 ${m}월 ${d}일` : `${y}년 ${m}월`
}

/** Weight like 33.1 -> "33.1%", 27 -> "27%" */
export const fmtPercent = (w: number) => `${Number.isInteger(w) ? w : w.toFixed(1)}%`

export const hostOf = (href: string) => {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return href
  }
}
