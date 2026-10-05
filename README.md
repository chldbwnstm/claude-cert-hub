# 클로드 자격증 허브

Anthropic의 Claude 인증 4종(CCAO-F, CCDV-F, CCAR-F, CCAR-P) 시험 정보와 준비 자료를 한국어로 정리한 비공식 사이트입니다.
Anthropic과 관계없는 사이트이며, 시험 정보는 공식 시험 가이드와 Anthropic Partner Academy 안내가 우선합니다.

영어판(Claude Cert Hub)은 `/en/` 경로에 있습니다. 한국어가 원문이고, 영어판은 한국어를 번역한 것입니다.

사이트: https://chldbwnstm.github.io/claude-cert-hub/ (한국어) · https://chldbwnstm.github.io/claude-cert-hub/en/ (English)

## 구조

- `src/data/certs.json`, `courses.json`, `policies.json`: 공식 문서에서 확인한 시험 정보
- `src/data/resources/*.json`: 학습 자료 목록 (파일별로 나눠 관리)
- `src/lib/editorial.ts`: 예상 학습 시간, 추천 순서, 12주 일정 같은 편집 내용 (한국어·영어)
- `src/views/`: 페이지 본문. `src/pages/`와 `src/pages/en/`이 같은 뷰에 언어만 바꿔 연결합니다.
- `src/i18n/ui.ts`: 헤더, 푸터, 카드에 쓰는 공통 문구
- `scripts/check-translation.mjs`: 한국어와 영어 필드의 숫자가 다른 곳을 찾아 줍니다
- `scripts/validate-data.mjs`: 데이터 스키마 검사 (`npm run build` 전에 자동 실행)

## 개발

```sh
npm install
npm run dev        # http://localhost:4321/claude-cert-hub/
npm run validate   # 데이터만 검사 (영어 필드 누락도 확인)
npm run check:translation  # 한국어·영어 숫자 불일치 확인
npm run build      # 검사 후 dist/에 빌드
```

`main`에 push하면 GitHub Actions가 빌드해서 GitHub Pages에 배포합니다.
처음 한 번은 아래 설정이 필요합니다.

1. GitHub에 공개 저장소 `chldbwnstm/claude-cert-hub`를 만듭니다. 사이트 경로(`astro.config.mjs`의 `base`)와 사이트의 저장소·이슈 링크(`src/lib/format.ts`의 `REPO_URL`)가 이 이름을 씁니다.
2. 저장소 Settings → Pages → Build and deployment에서 Source를 GitHub Actions로 고릅니다. 이 설정 전에 push해서 배포가 실패했다면 설정 후 Actions 탭에서 워크플로를 다시 실행하면 됩니다.

## 정정 요청

틀린 정보나 빠진 자료는 [이슈](https://github.com/chldbwnstm/claude-cert-hub/issues)로 알려 주세요.
학습 자료를 추가할 때는 `src/data/resources/` 아래 JSON에 항목을 넣고 `npm run validate`를 통과시키면 됩니다.
실제 시험 문항을 옮긴 자료(덤프)는 싣지 않습니다.

## 영어판 관리

데이터 JSON의 한국어 필드(`summary`, `caution`, `*Ko` 등)를 고치면 짝이 되는 영어 필드(`summaryEn`, `cautionEn`, `*En`)도 같이 고쳐야 합니다. 빠지면 `npm run validate`가 실패합니다.
