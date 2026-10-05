// UI strings shared across pages. Page-specific copy lives next to each view.
import type { Category, CertCode, Pricing } from '../lib/data'

export type Lang = 'ko' | 'en'
export const LANGS: Lang[] = ['ko', 'en']

export const HTML_LANG: Record<Lang, string> = { ko: 'ko', en: 'en' }
export const OG_LOCALE: Record<Lang, string> = { ko: 'ko_KR', en: 'en_US' }

export const ui = {
  ko: {
    siteName: '클로드 자격증 허브',
    unofficial: '비공식',
    skip: '본문으로 건너뛰기',
    homeAria: '클로드 자격증 허브 홈',
    navAria: '주요 메뉴',
    footerAria: '바닥글 메뉴',
    nav: { certs: '인증 비교', roadmap: '준비 로드맵', resources: '학습 자료', exam: '응시 안내', about: '소개' },
    switchLabel: 'English',
    switchAria: 'Read this page in English',
    defaultTitle: '클로드 자격증 허브: Claude 인증 준비 정보 (비공식)',
    defaultDescription:
      'Anthropic의 Claude 인증 4종(Associate, Developer, Architect Foundations, Architect Professional)의 시험 정보, 응시 자격, 준비 순서와 학습 자료를 한국어로 정리한 비공식 사이트입니다.',
    ogAlt: '클로드 자격증 허브: Claude 인증 4종, 준비 정보를 한곳에 (비공식)',
    footer: (date: string) =>
      `클로드 자격증 허브는 Anthropic과 관계없는 비공식 정보 사이트입니다. Claude는 Anthropic의 상표입니다. 시험 정보는 ${date} 기준이며, 공식 시험 가이드와 Anthropic Partner Academy 안내가 우선합니다.`,
    footerLinks: { about: '소개와 면책', method: '정보 확인 방법', issues: '정정 요청' },
    newTab: '(새 창)',
    more: '자세히 보기 →',
    caution: '주의',
    price: '가격',
    korean: '한국어',
    unreachable: '접속 안 됨',
    certsCovered: '다루는 인증',
    questions: (n: string) => `문항 ${n}개`,
    updated: (d: string) => `업데이트 ${d}`,
    sources: (label: string, n: number) => `${label} ${n}개`,
    sourcesLabel: '출처',
    approxItems: (n: number) => (n < 1 ? '1문항 미만' : `약 ${n}문항`),
  },
  en: {
    siteName: 'Claude Cert Hub',
    unofficial: 'Unofficial',
    skip: 'Skip to content',
    homeAria: 'Claude Cert Hub home',
    navAria: 'Main menu',
    footerAria: 'Footer menu',
    nav: { certs: 'Compare exams', roadmap: 'Roadmap', resources: 'Resources', exam: 'Taking the exam', about: 'About' },
    switchLabel: '한국어',
    switchAria: '이 페이지를 한국어로 보기',
    defaultTitle: 'Claude Cert Hub: Claude certification prep (unofficial)',
    defaultDescription:
      'An unofficial guide to the four Claude certifications from Anthropic (Associate, Developer, Architect Foundations, Architect Professional): exam facts, eligibility, study order and prep resources.',
    ogAlt: 'Claude Cert Hub: the four Claude certifications, in one place (unofficial)',
    footer: (date: string) =>
      `Claude Cert Hub is an unofficial information site with no affiliation to Anthropic. Claude is a trademark of Anthropic. Exam information is as of ${date}; the official exam guides and Anthropic Partner Academy take precedence.`,
    footerLinks: { about: 'About and disclaimer', method: 'How we checked', issues: 'Report a correction' },
    newTab: '(opens in a new tab)',
    more: 'View details →',
    caution: 'Caution',
    price: 'Price',
    korean: 'Korean',
    unreachable: 'Unreachable',
    certsCovered: 'Exams covered',
    questions: (n: string) => `${n} questions`,
    updated: (d: string) => `Updated ${d}`,
    sources: (label: string, n: number) => `${label} (${n})`,
    sourcesLabel: 'Sources',
    approxItems: (n: number) => (n < 1 ? 'under 1 question' : `about ${n} question${n === 1 ? '' : 's'}`),
  },
} as const

export const CATEGORY_LABEL: Record<Lang, Record<Category, string>> = {
  ko: {
    platform: '학습 플랫폼',
    'question-bank': '문제은행·모의고사',
    guide: '교재·가이드',
    course: '강의·코칭',
    github: 'GitHub 저장소',
    tool: '학습 도구',
    article: '발표문·후기·글',
    community: '커뮤니티',
  },
  en: {
    platform: 'Learning platforms',
    'question-bank': 'Question banks and mock exams',
    guide: 'Study guides and books',
    course: 'Courses and coaching',
    github: 'GitHub repositories',
    tool: 'Study tools',
    article: 'Announcements, reports and articles',
    community: 'Communities',
  },
}

export const PRICING_LABEL: Record<Lang, Record<Pricing, string>> = {
  ko: { free: '무료', freemium: '무료 + 유료 옵션', trial: '체험 후 유료', paid: '유료' },
  en: { free: 'Free', freemium: 'Free + paid options', trial: 'Trial, then paid', paid: 'Paid' },
}

export const CERT_SHORT: Record<CertCode, string> = {
  'CCAO-F': 'Associate',
  'CCDV-F': 'Developer',
  'CCAR-F': 'Architect Foundations',
  'CCAR-P': 'Architect Professional',
}

export const LANGUAGE_NAMES: Record<Lang, Record<string, string>> = {
  ko: {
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
  },
  en: {
    ko: 'Korean',
    en: 'English',
    ja: 'Japanese',
    zh: 'Chinese',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    pt: 'Portuguese',
    ru: 'Russian',
    it: 'Italian',
    vi: 'Vietnamese',
    tr: 'Turkish',
    ar: 'Arabic',
    he: 'Hebrew',
    ur: 'Urdu',
    uk: 'Ukrainian',
    hi: 'Hindi',
    id: 'Indonesian',
  },
}
