// Editorial content: summaries, study-time estimates, and the suggested schedule.
// Everything here is the site's own judgment, labeled as such on the pages.
import type { CertCode } from './data'

export interface CertEditorial {
  audienceShort: string
  experienceShort: string
  studyHours: string
  studyWeeks: string
  estimateNote: string
}

export const certEditorial: Record<CertCode, CertEditorial> = {
  'CCAO-F': {
    audienceShort: '업무에 Claude를 쓰는 비개발 직군',
    experienceShort: '업무에서 Claude를 정기적으로 사용',
    studyHours: '10~20시간',
    studyWeeks: '2~3주',
    estimateNote: '업무에서 Claude를 꾸준히 써 왔다면 공식 준비 과정과 시험 가이드 점검만으로 짧게 끝낼 수 있습니다.',
  },
  'CCDV-F': {
    audienceShort: 'Claude로 앱과 에이전트를 만드는 엔지니어',
    experienceShort: '개발 1~5년, LLM 실무 6개월 이상, Python 또는 TypeScript',
    studyHours: '25~40시간',
    studyWeeks: '4~6주',
    estimateNote: '권장 강좌가 9개로 가장 많습니다. Claude API로 이미 개발하고 있다면 입문 강좌는 건너뛰어도 됩니다.',
  },
  'CCAR-F': {
    audienceShort: 'Claude 솔루션을 설계하는 아키텍트',
    experienceShort: 'Claude API·Agent SDK·Claude Code·MCP 실무 6개월 이상',
    studyHours: '15~40시간',
    studyWeeks: '2~6주',
    estimateNote: '실무 경험에 따라 차이가 큽니다. 경험자는 15~20시간, 입문자는 30~40시간 정도로 잡으세요.',
  },
  'CCAR-P': {
    audienceShort: '프로덕션 AI 시스템을 설계·납품하는 시니어',
    experienceShort: '아키텍처 경력 3년 이상, 프로덕션 LLM 경험 6개월 이상',
    studyHours: '20~30시간',
    studyWeeks: '3~5주',
    estimateNote: 'Architect Foundations 수준의 지식이 있다고 가정했습니다.',
  },
}

export interface Persona {
  title: string
  body: string
  path: CertCode[]
}

export const personas: Persona[] = [
  {
    title: '업무에 Claude를 쓰는 비개발 직군',
    body: '운영, 마케팅, 기획, 컨설팅처럼 Claude를 업무 도구로 쓴다면 Associate가 맞습니다. API나 코딩 지식은 묻지 않습니다.',
    path: ['CCAO-F'],
  },
  {
    title: 'Claude로 개발하는 엔지니어',
    body: 'Claude API, Claude Code, MCP로 무언가를 만들고 있다면 Developer부터 보고 Architect Foundations로 넘어가세요. 두 시험은 다루는 기술이 많이 겹칩니다.',
    path: ['CCDV-F', 'CCAR-F'],
  },
  {
    title: '설계와 기술 리드를 맡는 사람',
    body: '솔루션 설계, 고객 납품, 팀 리드를 맡는다면 Architect Foundations와 Professional을 차례로 보세요. Professional은 Foundations에 합격하지 않아도 응시할 수 있습니다.',
    path: ['CCAR-F', 'CCAR-P'],
  },
]

export interface RoadmapStep {
  weeks: string
  title: string
  courseIds: string[]
  prepFor?: CertCode
  tasks: string[]
  exam?: CertCode
}

// Developer -> Architect Foundations -> Architect Professional, about 7-8 hours a week.
export const roadmap: RoadmapStep[] = [
  {
    weeks: '1주',
    title: '공통 기초',
    courseIds: ['claude-101', 'ai-fluency'],
    tasks: ['Claude의 기본 기능과 AI 협업 원칙을 익힙니다. 네 시험 모두 이 두 강좌를 권장합니다.'],
  },
  {
    weeks: '2주',
    title: '개발 도구 입문',
    courseIds: ['ai-capabilities-limitations', 'claude-code-101', 'claude-platform-101'],
    tasks: ['모델의 한계, Claude Code 기본 사용법, Claude Platform 구성을 훑어봅니다.'],
  },
  {
    weeks: '3~4주',
    title: 'Claude API 실습',
    courseIds: ['building-with-claude-api'],
    tasks: ['강의만 듣지 말고 Python이나 TypeScript로 도구 사용(tool use) 루프를 직접 구현해 봅니다.'],
  },
  {
    weeks: '5주',
    title: 'MCP, Agent Skills, 서브에이전트',
    courseIds: ['intro-mcp', 'mcp-advanced', 'intro-agent-skills', 'intro-subagents'],
    tasks: ['작은 MCP 서버를 하나 만들어 Claude Code에 연결해 봅니다.'],
  },
  {
    weeks: '6~7주',
    title: 'Developer 마무리',
    courseIds: ['claude-code-in-action'],
    prepFor: 'CCDV-F',
    tasks: [
      'Developer 준비 과정을 끝내고 시험 가이드의 도메인별 항목을 하나씩 점검합니다.',
      '120분에 맞춰 모의고사를 한 번 풀어 봅니다.',
    ],
    exam: 'CCDV-F',
  },
  {
    weeks: '8~10주',
    title: 'Architect Foundations',
    courseIds: [],
    tasks: [
      '시험 가이드의 시나리오 6개와 샘플 문제를 풉니다. 시험에는 이 중 4개가 나옵니다.',
      'Agent SDK로 서브에이전트를 쓰는 에이전트를 만들고, CLAUDE.md·hooks·plan mode를 직접 설정해 봅니다.',
      'AWS나 Google Cloud를 쓴다면 Bedrock, Vertex AI 강좌를 추가로 듣습니다.',
      '60문항 모의고사를 120분에 맞춰 두 번 풉니다.',
    ],
    exam: 'CCAR-F',
  },
  {
    weeks: '11~12주',
    title: 'Architect Professional',
    courseIds: [],
    prepFor: 'CCAR-P',
    tasks: [
      'Professional 준비 과정을 듣습니다.',
      '거버넌스, 평가와 테스트, 이해관계자 커뮤니케이션처럼 Foundations에서 깊게 다루지 않은 도메인을 보강합니다.',
    ],
    exam: 'CCAR-P',
  },
]
