# 아키텍처

> **스코프**: 기술 스택, 코드 진입점, 라우트 그룹, 데이터 흐름.
> 코드 규칙·컴포넌트 인벤토리·스타일 규칙은 저장소의 `AGENTS.md`가 원본이다.
> 구조는 코드를 원본으로 삼는다. 파일 단위 트리는 여기 적지 않는다.

## 기술 스택

| 항목         | 값                                            |
| ------------ | --------------------------------------------- |
| Framework    | Next.js 15 (App Router, Turbopack)            |
| Language     | TypeScript 5 (strict)                         |
| Styling      | Tailwind CSS 4 (custom theme)                 |
| Font         | Pretendard (본문, `pretendard` 패키지로 자체 제공) + Geist Mono (코드) |
| DB           | Supabase (PostgreSQL)                         |
| Auth         | next-auth v4 (Google OAuth)                   |
| Editor       | Tiptap + Mermaid                              |
| Server State | Server Action + `revalidatePath`              |
| Client State | Zustand                                       |
| 뉴스 수집    | rss-parser + OpenAI gpt-4o-mini (Vercel Cron) |
| Validation   | Zod                                           |
| Analytics    | GA4 + Vercel Analytics                        |
| Icons        | Lucide React                                  |
| Deploy       | Vercel                                        |
| Git Hooks    | Husky + lint-staged                           |

## 코드 진입점

전체 파일 목록이 필요하면 `find src -type f`를 실행하라. 아래에는 길을 잃었을 때 참고할 진입점만 적는다.

| 영역            | 위치                                                | 비고                                                                     |
| --------------- | --------------------------------------------------- | ------------------------------------------------------------------------ |
| 페이지 라우트   | `src/app/(blog)/`, `src/app/(protected)/`           | 그룹별 권한은 아래 "라우트 그룹" 참고                                    |
| API · 크론      | `src/app/api/`                                      | NextAuth, fetch-news, cleanup-images                                     |
| SEO 메타 라우트 | `src/app/` — `sitemap.ts`, `robots.ts`, `feed.xml/` | 1h ISR                                                                   |
| 서버 액션       | `src/actions/`                                      | post / series / image, 도메인별 1파일                                   |
| 도메인 로직     | `src/lib/`                                          | auth, supabase(service_role), rss, article, llm, export, image-converter |
| 상수            | `src/lib/constants/`                                | tags, nav, site(SITE_URL), portfolio                                     |
| 컴포넌트        | `src/components/`                                   | 분류 기준은 `AGENTS.md` 컴포넌트 섹션 참고                               |
| 상태            | `src/stores/` (Zustand), `src/hooks/`               |                                                                          |
| 검증 · 타입     | `src/schemas/` (Zod), `src/types/`                  | `ActionResult<T>`는 `action.type.ts`                                     |
| 미들웨어        | `src/middleware.ts`                                 | `/write`, `/edit` 경로 가드                                              |

## 라우트 그룹

| 그룹          | 경로                                                | 레이아웃                          | 인증                                               |
| ------------- | --------------------------------------------------- | --------------------------------- | -------------------------------------------------- |
| `(blog)`      | `/`, `/posts`, `/posts/[id]`, `/news`, `/news/[id]` | SideNav + Footer                  | 불필요                                             |
| `(portfolio)` | `/portfolio` (창은 가상 경로)                       | Windows 95 바탕화면 + 작업 표시줄 | 불필요                                             |
| `(protected)` | `/write`, `/edit/[id]`                              | 최소 레이아웃                     | admin 필수 (`middleware.ts` + 서버 액션 이중 검증) |
| `(lab)`       | `/ui`, `/ui/[slug]`                                 | 쇼룸 상단 바 + 왼쪽 메뉴          | 불필요. 검색엔진 색인은 막는다(`noindex`)          |
| `api`         | `/api/auth/*`, `/api/cron/*`                        | 없음                              | 크론은 `CRON_SECRET` Bearer 검증                   |
| 메타          | `/sitemap.xml`, `/robots.txt`, `/feed.xml`          | 없음                              | 불필요 (1h ISR)                                    |

`/portfolio`는 포트폴리오 페이지다. 블로그와 달리 SideNav 없이 Windows 95 바탕화면을 표시하고, 진입할 때 진행 막대가 한 칸씩 차오르는 부팅 화면(`Win95Boot`)을 한 번 보여준다. 포트폴리오의 실제 경로는 `/portfolio` 하나뿐이고, 창은 `Win95WindowManager`가 가상 경로(`about`, `project`, `project/<slug>`)로 연다. 창은 여러 개를 동시에 열 수 있고, 클릭한 창이 맨 앞으로 오며, 작업 표시줄에는 열린 창마다 버튼이 생긴다. 창은 최소화할 수 있고, 작업 표시줄 버튼으로 다시 띄운다. 최대화 버튼이나 제목줄 더블클릭으로 창을 최대화하고, 가장자리와 모서리를 끌어 크기를 바꾼다. 작업 표시줄 오른쪽의 확대 버튼은 모든 창 본문의 배율(100·125·150·200%)을 함께 바꾸고, 설정한 값은 브라우저의 `localStorage`에 저장한다. 폭이 640px 미만이면 창을 항상 화면에 꽉 채워 연다. 바탕화면의 `about` 앱은 소개·기술·교육 창을, `project` 폴더는 프로젝트 앱 목록 창을, `DOOM` 앱은 게임 창을 연다. 프로젝트 앱에 마우스를 올리면 대표 캡처와 기간이 담긴 미리 보기 대화상자가 커서를 따라다니고, 클릭하면 해당 프로젝트의 문서 창이 열린다. 창 내용은 `page.tsx`가 서버에서 렌더링해 전달하고, 열린 창의 내용만 화면에 표시한다. `/portfolio?open=project/secome`처럼 `open` 파라미터를 지정하면 진입하자마자 해당 창을 연다. 작업 표시줄 맨 왼쪽의 "블로그" 버튼을 누르면 블로그로 돌아간다. 화면은 뷰포트 크기로 고정해 문서가 길어져도 늘어나지 않는다. 창마다 처음 열릴 때의 크기가 정해져 있고, 내용이 길면 창 본문만 스크롤된다. 창은 제목줄을 드래그해 옮길 수 있다. 페이지는 DB를 거치지 않고 `lib/constants/portfolio.ts`만 참조해 정적으로 렌더링한다. `next.config.ts`에서 `/about`, `/projects`, `/projects/[projectName]`은 `open` 파라미터를 붙인 `/portfolio`로 영구 리다이렉트한다.

바탕화면의 `DOOM` 앱은 `public/doom/index.html`을 iframe으로 띄운다. 이 페이지는 클릭해서 시작하면 jsDelivr에서 `wasm-doom@1.2.0`(MIT, 셰어웨어 DOOM1.WAD 내장, 약 7MB)을 내려받는다. 게임을 멈추는 API가 없고 문서 전체의 키 입력을 가로채기 때문에 iframe 안에서 실행하며, 창을 닫으면 iframe이 제거되면서 게임도 종료된다. 소리는 나지 않는다.

`/ui`는 디자인 토큰과 컴포넌트를 보여 주는 쇼룸이다. 목록은 `_registry/registry.ts` 한 곳에서 관리하고, 항목마다 `_examples/`의 예시 컴포넌트를 미리 보기와 코드 탭에 표시한다. 코드와 "쓰는 곳"(해당 컴포넌트를 import하는 파일)은 빌드 시 파일 시스템에서 읽으므로 모든 페이지가 정적으로 생성된다. 공개 페이지지만 `robots: noindex`를 설정해 검색 결과에는 노출되지 않는다. robots.txt에서 차단하면 크롤러가 noindex를 읽을 수 없으므로 robots.txt에는 추가하지 않는다.

각 프로젝트는 서비스 한 줄(`tagline`)과 대표 이미지(`cover`), 짧은 소개(`intro`), 구조 다이어그램(`architecture`)을 갖고, 과제는 문제·접근 방법·해결 방법·확인 결과·한계 순으로 나누고 수치(`metric`)와 시각 자료(`visuals`)를 붙인다. 과제 항목은 라벨을 굵은 소제목으로 두고 내용을 그 아래에 쌓는다. 수치에는 출처 등급(실측·인용·계산·구조·못 잼)을 함께 적고, 다이어그램은 mermaid 코드로 두어 `MermaidDiagram`이 그린다. 아직 캡처가 없는 이미지는 `media` 없이 두면 화면에 이미지 자리로 나온다. 문서 창에는 목차를 두지 않는다. `ProjectDetail`은 섹션과 과제 헤딩에 id(`intro`, `architecture`, `challenges`, `challenge-1`…, `retrospective`)를 붙이므로 `#challenge-1` 같은 링크로 바로 이동할 수 있다.

## 데이터 흐름

```
[사용자] → [Server Component] → [Supabase] → [SSR 렌더링]
                                                    │
[사용자] → [Client Component] → [Server Action] → [Supabase]
                │                       │
                │                       └── revalidatePath → RSC 재생성
                │
                └── [Zustand] ← 전역 UI 상태 (모달/토스트/사이드바)

[Vercel Cron] → [fetch-news] → [RSS 8종 + 원문] → [gpt-4o-mini] → [tech_news]
             └→ [cleanup-images] → 24h 경과 고아 이미지 삭제
```
