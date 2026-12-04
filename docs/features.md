# 기능 명세

> **스코프**: 인증·게시글·조회수·뉴스·SEO·에러 처리 동작 명세.
> 서버 액션 작성 규약(`ActionResult<T>`, 권한 → Zod → 로직 → revalidate 순서)은 저장소의 `AGENTS.md`가 원본이다.

## 인증 · 권한

Google OAuth(next-auth v4) + Supabase Adapter를 사용한다. 세션은 JWT 전략을 사용한다.

| 역할 | 판별 | 권한 |
|---|---|---|
| 비로그인 | 세션 없음 | 게시글·뉴스 열람, 조회수 |
| Admin | 세션 이메일 === `ADMIN_EMAIL` | + 게시글 CRUD, 이미지 업로드 |

### 파일 구성

- `lib/auth.ts` — NextAuth 설정 + 권한 헬퍼
- `app/api/auth/[...nextauth]/route.ts` — NextAuth API Route
- `providers/AuthProvider.tsx` — SessionProvider 래퍼(클라이언트)
- `types/next-auth.d.ts` — 세션 타입 확장(`user.id`, `user.isAdmin`)
- `middleware.ts` — `/write`, `/edit` 경로 가드. **서버 액션 호출은 막지 못한다** (`AGENTS.md` 참조)

### 권한 헬퍼

`isAdmin(): boolean` (`lib/auth.ts`) — 유일한 권한 헬퍼. 관리자 권한이 필요한 서버 액션의 첫 줄에서 호출한다.

### 로그인 UI

`signIn('google')` / `signOut()`. 사이드 네비 하단과 모바일 헤더의 로그인/프로필 버튼(`LoginButton`, `ProfileButton`). 방문자는 로그인할 일이 없으므로 `LoginButton`은 회색 아이콘으로만 둔다. 관리자가 아닌 계정으로 로그인해도 권한은 비로그인 방문자와 같다.

## 게시글

### CRUD

- **작성/수정/삭제**: admin만. **열람**: 모든 사용자(비로그인 포함)
- 본문은 Tiptap JSONContent로 DB에 저장
- 목록: 카테고리별 필터링 + 페이지네이션. 글이 없으면 Admin에게만 '새 글 작성' 링크 노출
- 카드 메타: **날짜 · 조회수**만 표시한다. 읽는 시간은 표시하지 않는다
- 카드 제목 헤딩 레벨은 `titleAs` prop으로 지정한다 — posts 목록(h1 아래)은 h2, 홈 섹션(h2 아래)은 기본값 h3

### 상세 페이지 — 본문 렌더링

- **상세 페이지는 5분 ISR로 캐싱한다** (`force-static` + `revalidate = 300`, `generateStaticParams`는 빈 배열이라 처음 요청될 때 만든다). 그래서 이 페이지는 세션 쿠키를 읽지 않고, 수정·삭제 버튼은 `PostAdminActions`가 클라이언트 세션(`session.user.isAdmin`)으로 보여 준다. 실제 권한 검사는 서버 액션과 미들웨어가 한다
- 조회수와 시리즈가 없는 글의 이전/다음 글은 최대 5분 늦게 반영된다. 글을 저장·삭제하면 서버 액션이 해당 경로를 바로 갱신한다
- **서버에서 정적으로 렌더링한다** (`PostContent`, `@tiptap/static-renderer`). 본문 HTML이 SSR 응답에 그대로 포함되어 검색엔진·링크 미리보기·`#heading` 딥링크가 동작한다
- 읽기 페이지에는 Tiptap 편집 런타임이 포함되지 않는다
- 코드블록은 서버에서 highlight.js로 강조한 뒤 보낸다(`StaticCodeBlock`). 에디터는 lowlight로 같은 결과를 실시간으로 보여 준다
- Mermaid만 클라이언트에서 렌더링한다(`MermaidDiagram`) — mermaid는 브라우저 전용이다. 서버는 스켈레톤을 내보낸다
- **mermaid는 정적 import하지 않는다.** 그릴 때 `import('mermaid')`로 불러오고 `initialize`도 그때 한 번만 실행한다. 정적 import하면 다이어그램이 없는 글에서도 mermaid·d3·dompurify를 내려받아 실행한다
- **다이어그램은 뷰포트에 가까워지면 그린다** (`useInViewOnce`, `rootMargin: '200px 0px'`). 로드 시점에 전부 그리면 메인 스레드를 점유해 본문 LCP가 늦어진다 (`PLAN.md` D-006)
- 이미지는 `<img loading="lazy" decoding="async">`. 원본 크기를 저장하지 않아 `next/image`는 사용할 수 없다
- **표 셀은 직접 매핑한다**: 정적 렌더러는 `class`/`style` 외의 속성명을 그대로 넘기므로, 그대로 두면 `colspan`/`rowspan`이 React 경고를 발생시킨다. 열 너비(`colwidth`)는 에디터에서 resizable 노드뷰가 `colgroup`으로 그리지만 정적 렌더에는 노드뷰가 없으므로, `table` 매핑이 첫 행의 `colwidth`를 읽어 `colgroup`을 만든다

### 상세 페이지 — TOC

- heading(h2~h4)을 파싱해 목차로 보여 준다. `2xl`(1536px) 이상에서는 본문 오른쪽 여백에 고정하고, 그 미만에서는 본문 위 접이식 패널로 둔다. 패널은 처음에는 닫혀 있으며, 항목을 누르면 해당 위치로 이동한 뒤 닫힌다
- 에디터의 Heading Shift(`#` → h2)를 반영한 계층 매핑: h2=L1, h3=L2, h4=L3
- **헤딩 id는 `PostContent`가 서버 렌더링 시 붙인다.** 페이지가 `extractTocFromTiptap` 결과 하나를 `TableOfContents`와 `PostContent` 양쪽에 넘기므로 id가 항상 일치한다. 텍스트가 없는 헤딩은 양쪽 모두 건너뛴다
- `IntersectionObserver`로 현재 위치를 하이라이트하고, 클릭하면 스무스 스크롤한다. 헤딩에 `scroll-mt-24`를 적용해 고정 헤더 여백을 확보한다
- 헤딩에 마우스를 올리거나 키보드 포커스를 두면 제목 옆에 `#` 앵커가 나타난다. 섹션 주소를 복사해 공유할 때 사용한다. prose 링크 스타일은 `not-prose`로 비활성화한다

### 상세 페이지 — 읽기 진행 막대

- 화면 맨 위에 `ReadingProgress` 막대가 고정되어 스크롤한 만큼 왼쪽부터 차오른다. CSS scroll-driven animation(`animation-timeline: scroll()`)으로 구현하므로 JS를 사용하지 않는다
- 지원하지 않는 브라우저에서는 막대를 숨긴다. 사용자의 스크롤을 그대로 반영하는 표시이므로 모션 최소화 설정에서도 끄지 않는다

### 상세 페이지 — 이전/다음 글

- 본문 하단(내보내기 버튼 아래)에 `AdjacentNav`를 표시한다
- **시리즈 글이면 시리즈 내 앞뒤 편**을 이전/다음 글로 보여 준다. 시리즈의 첫 편에는 이전 글이 없고, 마지막 편에는 다음 글이 없다
- 시리즈가 없는 글은 `created_at` 기준으로 인접한 글 2건을 `maybeSingle()`로 조회한다 — 이전 글 = 더 오래된 글, 다음 글 = 더 최신 글
- 양쪽 모두 없으면 렌더링하지 않는다

### 시리즈

- 글 작성·수정 화면의 제목 입력란 앞에 `SeriesButton`이 있다. 시리즈를 고르면 `[시리즈 이름]`으로 표시해 제목 앞에 붙는 모습을 미리 보여 주고, 고르지 않으면 `+ 시리즈`로 표시한다. 누르면 `SeriesDialog`가 열린다. 별도의 시리즈 목록·상세 페이지는 없다
- **다이얼로그의 "이 글의 시리즈" 구역에서 정한 내용은 글을 저장할 때 반영된다.** 시리즈 없음·기존 시리즈·새 시리즈 중 하나를 고르고 **적용**을 누르면 에디터에 반영된다. 새 시리즈는 글을 저장할 때 만들며, 같은 이름의 시리즈가 있으면 해당 시리즈에 글을 추가한다
- 시리즈를 고르면 시리즈에 속한 글 목록이 나오며, 그중 **이 글 행만** 움직일 수 있다(`SeriesOrderList`). 손잡이를 끌어 원하는 글 사이에 놓거나(마우스·터치), 손잡이에 포커스를 두고 ↑/↓ 키로 옮긴다. 다른 글의 순서는 여기서 바꿀 수 없다
- 위치는 서버에 `seriesAfter`(`first` 또는 앞 글 id)로 넘긴다. 서버는 이 글을 지정한 자리에 끼워 넣고 시리즈 전체 순서를 1부터 다시 매긴다. 위치를 옮기지 않았다면 새로 들어온 글은 맨 끝에 두고, 기존 글은 원래 자리를 유지한다. 순서가 같으면 `created_at` 순으로 정렬한다
- **"시리즈 관리" 구역의 이름 변경·삭제는 누르는 즉시 반영된다**(`actions/series.ts`). 다른 글에도 영향을 주기 때문에 글 저장과 묶지 않는다. 변경하려는 이름이 다른 시리즈와 겹치면 합치지 않고 실패한다. 삭제할 때는 행 안에서 한 번 더 확인하며, 속한 글은 지우지 않고 시리즈에서만 뺀다
- 편집 중인 글에서 선택한 시리즈를 삭제하면 에디터의 선택도 비운다. 임시 저장에서 불러온 시리즈가 그사이 삭제됐다면 `[삭제된 시리즈]`로 표시한다. 이 상태로 저장하면 시리즈 없이 저장하는 대신 서버가 에러를 돌려준다
- 글이 시리즈에서 빠지거나 삭제돼 소속 글이 하나도 남지 않으면 해당 시리즈를 자동으로 삭제한다
- 상세 페이지 본문 위에 `PostSeriesList`를 표시한다. 시리즈 글 목록과 현재 위치(n / 전체)를 보여 주고 현재 글을 강조한다. 접고 펴는 동작은 `CollapsiblePanel`(`<details>`)이 맡으므로 클라이언트 JS 없이 동작한다
- **글 하나의 시리즈가 바뀌면 같은 시리즈에 속한 다른 글의 상세 페이지도 바뀐다.** 따라서 작성·수정·삭제 액션은 이전·현재 시리즈에 속한 모든 글에 `revalidatePath`를 호출한다

### 에디터 연동 요점

- **Heading Shift**: `#` 입력 시 `<h2>` 생성(1페이지 1H1 원칙). 자세한 내용은 `editor.md`
- **Export**: 상세 페이지에서 Markdown으로 내보내기(`DropdownMenu` 활용)
- **스키마 동기화**: 에디터에 확장을 추가하면 `PostContent`의 `POST_SCHEMA`에도 추가해야 한다. JSON에 없는 노드 타입이 있으면 정적 렌더링이 실패한다

### 태그

- `TAG_DICTIONARY`(`lib/constants/tags.ts`)에 있는 태그만 입력할 수 있다. 태그는 목록에서 필터 버튼으로 노출하지 않고 검색에 쓴다(아래 "검색")
- `TagInputField` 자동완성으로 입력 — `keywords`는 검색용이므로 소문자로 적는다(입력값을 소문자로 변환해 비교). Enter 처리 전에 **`e.nativeEvent.isComposing`을 반드시 먼저 검사한다** — 한글 조합 중 Enter는 글자를 확정하는 데 쓰이므로, 이 가드가 없으면 조합 중인 글자가 그대로 태그로 등록된다
- 현재 사전: Javascript, Typescript, React, Next.js, CSS, Browser, Performance, Testing, Network, Security, Database, Algorithm, Java, Python

### 검색

- `/posts` 제목 옆의 검색 버튼(`PostSearch`)으로 검색 창을 연다. ⌘K / Ctrl+K로도 열린다. `lg` 이상에서는 화면 위쪽에 뜨는 Spotlight형 창, 그 아래에서는 아래에서 올라오는 드로어다. 둘 다 `<dialog>`의 `showModal()`로 열어 포커스 가두기·Esc 닫기는 브라우저에 맡긴다
- 입력이 200ms 멈추면 `searchPosts` 서버 액션(`actions/search.ts`)으로 최대 8개를 미리 보여준다. 늦게 도착한 이전 요청의 응답은 버린다. ↑↓로 고르고 Enter로 글을 연다. 마지막 항목 "전체 결과 보기"는 `/posts?q=`로 이동한다
- `/posts?q=`는 같은 조건의 전체 결과를 페이지네이션과 함께 보여준다
- 검색어는 `postSearchQuerySchema`로 정리한다 — 앞뒤 공백 제거, 50자 제한, `"`·`\` 제거
- 조건(`lib/utils/postSearch.ts`)은 **제목 부분 일치(`ilike`) 또는 태그 일치**다. 검색어가 태그 이름이나 `keywords`의 일부와 맞으면 그 태그가 붙은 글도 찾는다 — "리액트" → React, "jwt" → Security
- 본문은 검색하지 않는다
- 페이지네이션 링크는 `q`를 유지한다

**태그는 "어떤 스택인가"가 아니라 "무엇에 대한 글인가"를 기준으로 나눈다.** 따라서 Frontend/Backend처럼 거의 모든 글에 해당하는 태그는 두지 않는다. 인증 관련 글은 `Security`에 넣고, `인증`·`인가`·`oauth`·`jwt`는 keywords로 검색된다.

## 조회수

- `ViewCounter` 클라이언트 컴포넌트가 마운트될 때 `incrementViewCount` Server Action 호출
- `viewed_posts` 쿠키로 24시간 이내 동일 게시글 중복 집계 방지
- 화면에는 DB 저장값을 그대로 표시. 조회수 증가는 렌더링 이후에 일어나 최초 조회자에게 1 낮게 보이지만, 재방문자에게 부풀려 보이는 것보다 정확하다

> ⚠️ 중복 방지가 클라이언트 쿠키에만 있어 Server Action을 직접 호출하면 무제한으로 늘릴 수 있다. 서버 측 검증 필요 — `PLAN.md` T-101.

## 기술 뉴스

프론트엔드 관련 RSS를 수집해 한국어 마크다운으로 요약하고 `tech_news`에 저장한다.

### 목록 · 상세 표시

- 목록: 소스 필터(FilterChip) + 페이지네이션(20개/페이지, 공용 `Pagination` 사용)
- 카드 날짜는 상대 시간(`formatRelativeTime`, "3시간 전")으로 표시 — 뉴스는 신선도가 중요하다
- 상세 본문은 게시글과 동일한 `.prose` 스타일을 사용 — `globals.css`가 단일 출처
- 원문 북마크 카드의 이미지는 `/api/news/[id]/image`가 원문의 Open Graph 이미지로 리디렉션한다. 이미지가 없으면 404가 아니라 204를 반환한다 — 404면 브라우저 콘솔에 에러가 남는다. 카드는 `onError`에서 대체 그림을 그린다

### 수집 소스

| source | 피드 |
|---|---|
| `react` | `react.dev/rss.xml` |
| `nextjs` | `nextjs.org/feed.xml` |
| `typescript` | `devblogs.microsoft.com/typescript/feed/` |
| `chrome` | `developer.chrome.com/static/blog/feed.xml` |
| `tailwindcss` | `tailwindcss.com/feeds/feed.xml` |
| `javascript` | `javascriptweekly.com/rss/` |
| `node` | `nodeweekly.com/rss/` |
| `frontend` | `frontendfoc.us/rss/` |

### 파이프라인 (`/api/cron/fetch-news`, 매일 00:00 UTC)

1. `Authorization: Bearer $CRON_SECRET` 검증 → 불일치 시 401
2. 날짜 기준 계산(기본 `DEFAULT_SINCE_DAYS`=2일, `?days=N` / `?since=YYYY-MM-DD`로 재정의)
3. 기존 `original_url` 일괄 조회(N+1 방지)
4. 피드별 파싱 — 실패는 `feedsFailed`/`errors`에 집계(조용히 넘기지 않는다)
5. 날짜 필터로 스킵 → **LLM 호출 전에** 걸러 비용 절감
6. 신규 기사 원문 수집(`lib/article.ts`). 실패하면 RSS 설명으로 대체하고, 근거 텍스트가 400자 미만이면 게시를 보류한다(`deferred`)
7. gpt-4o-mini로 요약한 뒤 INSERT, 기사 간 1초 딜레이

### 비용·안정성 가드

- 피드별 timeout 15초(rss-parser 기본 60초)
- 전체 실행 시간이 250초를 초과하면 중단하고 `timeout: true` 반환(Vercel `maxDuration` 300초 대비)
- 429는 지수 백오프로 3회 재시도, 크레딧 소진(`exceeded your current quota`)은 즉시 실패
- `?days=N`으로 백필 가능. 중복은 건너뛰므로 반복 실행해도 안전하다

### 필수 환경변수

`CRON_SECRET`, `OPENAI_API_KEY` — **Vercel에도 등록해야 한다.** 누락 시 크론은 처리를 시작하기 전에 명시적으로 실패한다: `CRON_SECRET` 불일치/부재는 **401**, `OPENAI_API_KEY` 부재는 사전 검사에서 **500**. 200을 반환하며 조용히 실패하면 장애가 드러나지 않으므로 이 동작을 유지한다.

## Google Analytics 4

- `next/script`로 GA 스크립트 로드(`afterInteractive` 전략)
- 측정 ID: `G-ZL70EZYFER`
- Vercel Analytics + Speed Insights 병행 운영

## SEO

| 경로 | 내용 | 갱신 |
|---|---|---|
| `/sitemap.xml` | 정적 경로 + 전체 게시글 + 전체 뉴스 | 1시간 ISR |
| `/robots.txt` | `/write`, `/edit/`, `/api/` 차단 + 사이트맵 링크 | 정적 |
| `/feed.xml` | 자체 RSS 2.0, 최신 20건. 요약은 Tiptap 본문에서 추출 | 1시간 ISR |

- 절대 URL은 `lib/constants/site.ts`의 `SITE_URL`을 단일 출처로 사용한다
- `sitemap.ts`의 `revalidate`를 제거하면 빌드 시점에 고정되어 새 글이 재배포 전까지 반영되지 않는다. **반드시 유지할 것**
- 게시글 상세는 `generateMetadata`로 OpenGraph 메타 생성(본문 160자 요약)

## 에러 처리

| 파일 | 범위 |
|---|---|
| `app/(blog)/error.tsx` | (blog) 그룹 렌더링 예외. `reset()` 재시도 + `error.digest` 노출 |
| `app/not-found.tsx` | 일치하는 경로가 없거나 `notFound()`를 호출한 경우 |

Server Action 반환 규약(`ActionResult<T>`, 예외를 던지지 않음)은 `AGENTS.md` 서버 액션 섹션이 원본이다. 클라이언트는 실패를 토스트로 표시한다.
