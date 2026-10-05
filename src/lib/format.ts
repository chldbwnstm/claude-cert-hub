import { LANGUAGE_NAMES, type Lang } from '../i18n/ui'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Site-relative link that respects the deploy base path and language, e.g. url('certs/', 'en') -> /claude-cert-hub/en/certs/ */
export const url = (path = '', lang: Lang = 'ko') =>
  `${BASE}/${lang === 'en' ? 'en/' : ''}${path.replace(/^\//, '')}`

/** The same page in the other language: /claude-cert-hub/certs/ <-> /claude-cert-hub/en/certs/ */
export function switchLangPath(pathname: string, to: Lang) {
  const enPrefix = `${BASE}/en`
  const rest =
    pathname === enPrefix || pathname.startsWith(`${enPrefix}/`)
      ? pathname.slice(enPrefix.length) || '/'
      : pathname.slice(BASE.length) || '/'
  return to === 'en' ? `${enPrefix}${rest}` : `${BASE}${rest}`
}

export const REPO_URL = 'https://github.com/chldbwnstm/claude-cert-hub'
export const ISSUES_URL = `${REPO_URL}/issues`

export function languagesLabel(codes: string[], lang: Lang = 'ko') {
  const names = LANGUAGE_NAMES[lang]
  if (codes.length > 4) {
    if (lang === 'en') return `${codes.length} languages${codes.includes('ko') ? ' (incl. Korean)' : ''}`
    return `${codes.length}개 언어${codes.includes('ko') ? '(한국어 포함)' : ''}`
  }
  return codes.map((c) => names[c] ?? c).join(', ')
}

export const fmtNumber = (n: number) => n.toLocaleString('en-US')

export const fmtUsd = (n: number) => `$${n.toLocaleString('en-US')}`

/** 389 -> "약 6.5시간" / "about 6.5 hours"; 45 -> "45분" / "45 min" */
export function fmtMinutes(min: number, lang: Lang = 'ko') {
  if (min < 60) return lang === 'en' ? `${min} min` : `${min}분`
  const hours = Math.round(min / 6) / 10
  const h = Number.isInteger(hours) ? String(hours) : hours.toFixed(1)
  return lang === 'en' ? `about ${h} hour${h === '1' ? '' : 's'}` : `약 ${h}시간`
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "2026-10-05" -> "2026년 10월 5일" / "October 5, 2026"; "2026-07" -> "2026년 7월" / "July 2026" */
export function fmtDate(date: string, lang: Lang = 'ko') {
  const [y, m, d] = date.split('-').map(Number)
  if (lang === 'en') return d ? `${MONTHS[m - 1]} ${d}, ${y}` : `${MONTHS[m - 1]} ${y}`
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
