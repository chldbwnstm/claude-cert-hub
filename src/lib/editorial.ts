// Editorial content: summaries, study-time estimates, and the suggested schedule.
// Everything here is the site's own judgment, labeled as such on the pages.
import type { CertCode } from './data'
import type { Lang } from '../i18n/ui'

/** First release of the English edition. */
export const EN_RELEASE = '2026-10-06'

export interface CertEditorial {
  audienceShort: string
  experienceShort: string
  studyHours: string
  studyWeeks: string
  estimateNote: string
}

export const certEditorial: Record<Lang, Record<CertCode, CertEditorial>> = {
  ko: {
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
  },
  en: {
    'CCAO-F': {
      audienceShort: 'Non-developers who use Claude at work',
      experienceShort: 'Regular use of Claude at work',
      studyHours: '10–20 hours',
      studyWeeks: '2–3 weeks',
      estimateNote:
        'If you already use Claude at work regularly, the official prep course and a pass through the exam guide may be enough.',
    },
    'CCDV-F': {
      audienceShort: 'Engineers building apps and agents with Claude',
      experienceShort: '1–5 years of development, 6+ months with LLMs, Python or TypeScript',
      studyHours: '25–40 hours',
      studyWeeks: '4–6 weeks',
      estimateNote:
        'This exam has the most recommended courses (9). If you already build with the Claude API, you can skip the introductory ones.',
    },
    'CCAR-F': {
      audienceShort: 'Architects designing Claude solutions',
      experienceShort: '6+ months with the Claude API, Agent SDK, Claude Code and MCP',
      studyHours: '15–40 hours',
      studyWeeks: '2–6 weeks',
      estimateNote:
        'This varies a lot with hands-on experience: plan on 15–20 hours if you have it and 30–40 hours if you are new to these tools.',
    },
    'CCAR-P': {
      audienceShort: 'Senior engineers who design and deliver production AI systems',
      experienceShort: '3+ years in architecture, 6+ months with LLMs in production',
      studyHours: '20–30 hours',
      studyWeeks: '3–5 weeks',
      estimateNote: 'Assumes you already know the material at the Architect Foundations level.',
    },
  },
}

export interface Persona {
  title: string
  body: string
  path: CertCode[]
}

export const personas: Record<Lang, Persona[]> = {
  ko: [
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
  ],
  en: [
    {
      title: 'Non-developers who use Claude at work',
      body: 'If you use Claude as a work tool in operations, marketing, planning or consulting, Associate is the right fit. It does not test API or coding knowledge.',
      path: ['CCAO-F'],
    },
    {
      title: 'Engineers building with Claude',
      body: 'If you build with the Claude API, Claude Code or MCP, start with Developer and then move on to Architect Foundations. The two exams cover many of the same technologies.',
      path: ['CCDV-F', 'CCAR-F'],
    },
    {
      title: 'Architects and technical leads',
      body: 'If you design solutions, deliver for clients or lead a team, take Architect Foundations and then Professional. You can take Professional without passing Foundations first.',
      path: ['CCAR-F', 'CCAR-P'],
    },
  ],
}

export interface RoadmapStep {
  weeks: Record<Lang, string>
  title: Record<Lang, string>
  courseIds: string[]
  prepFor?: CertCode
  tasks: Record<Lang, string[]>
  exam?: CertCode
}

// Developer -> Architect Foundations -> Architect Professional, about 7-8 hours a week.
export const roadmap: RoadmapStep[] = [
  {
    weeks: { ko: '1주', en: 'Week 1' },
    title: { ko: '공통 기초', en: 'Foundations for every exam' },
    courseIds: ['claude-101', 'ai-fluency'],
    tasks: {
      ko: ['Claude의 기본 기능과 AI 협업 원칙을 익힙니다. 네 시험 모두 이 두 강좌를 권장합니다.'],
      en: ["Learn Claude's core features and the principles of working with AI. All four exams recommend these two courses."],
    },
  },
  {
    weeks: { ko: '2주', en: 'Week 2' },
    title: { ko: '개발 도구 입문', en: 'Developer tools' },
    courseIds: ['ai-capabilities-limitations', 'claude-code-101', 'claude-platform-101'],
    tasks: {
      ko: ['모델의 한계, Claude Code 기본 사용법, Claude Platform 구성을 훑어봅니다.'],
      en: ["Cover model limitations, the basics of Claude Code and how the Claude Platform fits together."],
    },
  },
  {
    weeks: { ko: '3~4주', en: 'Weeks 3–4' },
    title: { ko: 'Claude API 실습', en: 'Hands-on with the Claude API' },
    courseIds: ['building-with-claude-api'],
    tasks: {
      ko: ['강의만 듣지 말고 Python이나 TypeScript로 도구 사용(tool use) 루프를 직접 구현해 봅니다.'],
      en: ['Go beyond the videos: implement a tool-use loop yourself in Python or TypeScript.'],
    },
  },
  {
    weeks: { ko: '5주', en: 'Week 5' },
    title: { ko: 'MCP, Agent Skills, 서브에이전트', en: 'MCP, Agent Skills and subagents' },
    courseIds: ['intro-mcp', 'mcp-advanced', 'intro-agent-skills', 'intro-subagents'],
    tasks: {
      ko: ['작은 MCP 서버를 하나 만들어 Claude Code에 연결해 봅니다.'],
      en: ['Build a small MCP server and connect it to Claude Code.'],
    },
  },
  {
    weeks: { ko: '6~7주', en: 'Weeks 6–7' },
    title: { ko: 'Developer 마무리', en: 'Finish Developer' },
    courseIds: ['claude-code-in-action'],
    prepFor: 'CCDV-F',
    tasks: {
      ko: [
        'Developer 준비 과정을 끝내고 시험 가이드의 도메인별 항목을 하나씩 점검합니다.',
        '120분에 맞춰 모의고사를 한 번 풀어 봅니다.',
      ],
      en: [
        'Finish the Developer prep course and go through the exam guide domain by domain.',
        'Take one mock exam under the 120-minute limit.',
      ],
    },
    exam: 'CCDV-F',
  },
  {
    weeks: { ko: '8~10주', en: 'Weeks 8–10' },
    title: { ko: 'Architect Foundations', en: 'Architect Foundations' },
    courseIds: [],
    tasks: {
      ko: [
        '시험 가이드의 시나리오 6개와 샘플 문제를 풉니다. 시험에는 이 중 4개가 나옵니다.',
        'Agent SDK로 서브에이전트를 쓰는 에이전트를 만들고, CLAUDE.md·hooks·plan mode를 직접 설정해 봅니다.',
        'AWS나 Google Cloud를 쓴다면 Bedrock, Vertex AI 강좌를 추가로 듣습니다.',
        '60문항 모의고사를 120분에 맞춰 두 번 풉니다.',
      ],
      en: [
        'Work through the six scenarios and the sample questions in the exam guide. Each exam uses four of them.',
        'Build an agent that uses subagents with the Agent SDK, and set up CLAUDE.md, hooks and plan mode yourself.',
        'If you use AWS or Google Cloud, add the Bedrock or Vertex AI course.',
        'Take two 60-question mock exams under the 120-minute limit.',
      ],
    },
    exam: 'CCAR-F',
  },
  {
    weeks: { ko: '11~12주', en: 'Weeks 11–12' },
    title: { ko: 'Architect Professional', en: 'Architect Professional' },
    courseIds: [],
    prepFor: 'CCAR-P',
    tasks: {
      ko: [
        'Professional 준비 과정을 듣습니다.',
        '거버넌스, 평가와 테스트, 이해관계자 커뮤니케이션처럼 Foundations에서 깊게 다루지 않은 도메인을 보강합니다.',
      ],
      en: [
        'Take the Professional prep course.',
        'Strengthen the domains Foundations covers only lightly, such as governance, evaluation and testing, and stakeholder communication.',
      ],
    },
    exam: 'CCAR-P',
  },
]
