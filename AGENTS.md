# AGENTS.md

Next.js 15 App Router 기반 1인 기술 블로그. 관리자만 글을 쓰고, Google 로그인은 관리자 확인에만 쓴다. 매일 RSS 8곳을 수집해 LLM으로 요약하는 뉴스 큐레이션이 함께 돌아간다.

이 문서는 **코드에서 읽어낼 수 없는 것**만 담는다. 파일 목록이나 구현 세부는 `docs/`의 스펙 문서를 보라.

---

## 명령어

| 목적 | 명령 |
|---|---|
| 개발 서버 | `pnpm dev` (Turbopack, :3000) |
| 프로덕션 빌드 | `pnpm build` |
| 린트 | `pnpm lint` |
| 타입 검사 | `pnpm exec tsc --noEmit` |
| **전체 검증** | `pnpm verify` — 타입 + 린트 + 빌드 |
| 포맷 | `pnpm format` |

패키지 매니저는 **pnpm 고정**이다. npm/yarn을 쓰면 lockfile이 깨진다.

작업을 끝내기 전 `pnpm verify`가 통과해야 한다.

> **브랜치를 바꾼 직후 `tsc`가 없는 파일을 못 찾겠다고 하면** 이전 브랜치의 빌드 캐시 탓이다.
> `tsconfig.json`이 `.next/types/**`를 포함하기 때문에, 사라진 라우트를 참조하는
> `validator.ts`가 남아 에러를 낸다. `rm -rf .next` 후 다시 실행하면 된다.

---

## 반드시 알아야 할 것

이 항목들은 코드를 읽어서는 알기 어렵고, 모르면 사고가 난다.

### 1. Supabase 클라이언트는 `service_role`이다 — RLS가 없다

`lib/supabase.ts`의 클라이언트 하나가 공개 조회부터 관리자 쓰기까지 전부 처리하며 **RLS를 전면 우회한다.** 따라서 **모든 서버 액션이 스스로 권한을 검사해야 한다.**

`middleware.ts`가 `/write`, `/edit`을 막지만 **미들웨어는 서버 액션 호출을 막지 못한다.** 미들웨어만 믿고 액션에서 검사를 생략하면 그대로 뚫린다.

```ts
export async function createPost(formData: FormData) {
  if (!(await isAdmin())) return { success: false, error: '관리자 권한이 필요합니다.' };
  // ...
}
```

인증이 필요 없는 액션(예: 조회수 증가)은 **누구나 직접 호출할 수 있다**고 가정하고 설계하라.

### 2. 이미지는 2단계 정리 파이프라인을 탄다

업로드된 이미지는 `is_used = false`로 시작하고, 게시글 저장 시 `post_id`와 연결된다. 24시간 넘게 연결되지 않으면 크론이 삭제한다. `actions/post.ts`에는 각 단계 실패에 대한 롤백·강제삭제 경로가 있다. **이미지 관련 코드를 수정할 때 이 경로를 깨뜨리지 말 것.** 깨지면 스토리지에 좀비 파일이 남는다.

### 3. 들여오지 않는 것

- **TanStack Query** — 제거됐다. 서버 상태는 Server Action + `revalidatePath`, 낙관적 업데이트는 `useOptimistic`으로 처리한다. 재도입은 검색 기능 결정(`docs/PLAN.md` D-001, T-402) 이후에만
- **로거 라이브러리/유틸** — `console.warn`/`console.error`를 그대로 쓴다 (ESLint 허용)

### 4. 게시글 본문은 서버에서 정적으로 렌더링된다 — 에디터 확장을 추가하면 뷰어 스키마도 고쳐라

읽기 화면은 Tiptap 에디터가 아니라 `components/post/PostContent.tsx`가 `@tiptap/static-renderer`로 JSON을 서버에서 React로 바꾼다. 그 파일의 `POST_SCHEMA`는 **에디터(`TiptapEditor`)와 같은 노드·마크 집합이어야 한다.** 에디터에만 확장을 추가하고 여기를 빼먹으면, 그 노드를 쓴 새 글은 저장은 되는데 상세 페이지가 렌더에 실패한다. 근거와 구조는 `docs/PLAN.md` D-005.

---

## 코드 규칙

### 파일명

| 종류 | 패턴 | 예시 |
|---|---|---|
| 컴포넌트 | PascalCase `.tsx` | `PostCard.tsx` |
| 서버 액션 | 도메인명 `.ts` | `actions/post.ts` |
| Zod 스키마 | `*.schema.ts` | `post.schema.ts` |
| Zustand 스토어 | `use*Store.ts` | `useModalStore.ts` |
| 커스텀 훅 | `use*.ts` | `useIntersectionObserver.ts` |
| 타입 | `*.type.ts` | `post.type.ts` |

### TypeScript

- `strict: true`. `any` 금지 — 불가피하면 `unknown` + 타입 가드, 또는 정확한 타입으로 캐스팅
- Props는 `interface`로, 컴포넌트 바로 위에 선언
- 외부 입력은 `as`로 단언하지 말고 Zod `safeParse`로 검증

### 주석

주석에는 **기능 설명만** 쓴다. 코드만으로는 알기 어려운 내용을 짧고 명확하게 적고, 그 밖의 내용은 넣지 않는다.

**쓰는 것**

- 파일 상단 `@file` / `@description` 블록 — 이 파일이 맡은 기능을 한두 문장으로 설명
- 함수·컴포넌트·상수·타입 위 JSDoc — 무엇을 하는지와 이름만으로 알기 어려운 입력값·반환값·부수 효과
- 동작의 전제와 제약 — 모르고 수정하면 기능이 깨질 수 있는 내용 (예: `force-static`이 없으면 ISR이 동작하지 않는다, 실패 시 503을 반환해야 캐시되지 않는다)
- 규칙의 예외 — 이 부분만 다른 이유

**쓰지 않는 것**

- 코드를 그대로 풀어 쓴 설명 — `// 페이지 범위 계산`, `/** 게시글 제목 */ title`
- JSX 구역 라벨 — `{/* 헤더 */}`, `{/* 페이지네이션 */}`. 컴포넌트와 마크업만으로 충분하다
- 변경 이력·날짜·과거 사례 — "예전에는 ~했다", "2026-08-20 제거". git 이력에서 확인할 수 있다
- 백로그·문서 참조 — `docs/PLAN.md T-203 참조`. 문서에서 파일 경로를 연결한다
- 디자인 취향이나 결정 배경을 장황하게 설명한 내용 — 필요하면 `docs/`에 쓴다
- 장식용 구분선, 주석 처리된 죽은 코드, 한국어 주석 사이에 남아 있는 영어 문장

### 포맷 · import 순서

손으로 맞추지 마라. ESLint(`import/order`)와 Prettier가 커밋 시 `lint-staged`로 자동 정리한다. 설정은 `eslint.config.mjs`, `.prettierrc`에 있다.

---

## 컴포넌트

### 공용 컴포넌트를 먼저 쓴다

**UI를 만들기 전에 아래 인벤토리를 먼저 확인한다.** 여기 있는 것과 비슷한 걸 페이지 안에 인라인으로 다시 만들지 않는다 — 그게 이 표가 존재하는 이유다.

**`/ui` 쇼룸에서 컴포넌트의 실제 모습과 코드를 확인할 수 있다**(`src/app/(lab)/ui/`). `ui/` 컴포넌트를 추가하거나 API를 변경하면 `_registry/registry.ts`의 항목과 `_examples/`의 예시도 함께 수정한다. 예시는 실제 컴포넌트를 import하며, 서버 액션을 호출하는 컴포넌트는 넣지 않는다.

| 컴포넌트 | 위치 | 용도 |
|---|---|---|
| `EmptyState` | `common/` | 빈 목록 플레이스홀더 (점선 박스 + 안내 문구, 액션은 children) |
| `PageHeader` | `common/` | 페이지 제목 h1 + 설명. h1 크기는 `page-title` 유틸리티. 제목 옆 보조 표기는 `titleAside`, 설명 아래 메타 정보는 children |
| `RowList` / `RowLink` | `common/` | 구분선으로 나눈 플랫 목록과 목록의 각 행. 행 전체가 링크이며 hover 시 `surface-alt` 배경이 적용된다. 제목이 한 줄인 촘촘한 목록에는 `dense`를 쓴다. `PostCard`·`NewsCard`에서 사용한다 |
| `SectionHeader` | `common/` | 섹션 제목 + "전체 보기 →" 링크 |
| `BackLink` | `common/` | 상세 페이지의 "← 목록으로" |
| `AdjacentNav` | `common/` | 상세 페이지 하단의 이전/다음 항목 링크. 모바일은 한 열, `md` 이상은 두 열 |
| `TableOfContents` | `common/` | 게시글 상세 목차. `variant="sidebar"`는 본문 오른쪽 여백에 고정(2xl 이상), `"collapsible"`은 본문 위 접이식 패널(2xl 미만). 헤딩 id 배열을 받아 현재 위치를 강조한다 |
| `CollapsiblePanel` | `common/` | 회색 배경의 접이식 패널(`<details>`, JS 없음) — 아이콘·제목·보조 표기. 시리즈 목록과 모바일 목차가 쓴다 |
| `Pagination` | `common/` | 페이지네이션. 현재 페이지는 `bg-selected text-selected-text` |
| `ConfirmDialog` | `common/` | 확인/취소 다이얼로그 (Modal 스토어와 조합) |
| `Button` | `ui/` | **모든 버튼의 단일 출처** — variant: primary/outline/ghost/destructive, size: sm/md/icon. `href`를 주면 `next/link`로 렌더. 토글은 `aria-pressed` |
| `Input` | `ui/` | **모든 한 줄 입력란의 단일 출처** — variant: default(테두리, size sm/md)/bare(테두리 없이 글꼴 상속 — 글 제목·검색어·태그). Enter 처리는 `onEnter`로 받는다(한글 조합 중에는 Enter 무시) |
| `Field` / `Label` | `ui/` | 라벨 + 입력란 + 도움말 묶음. 내부의 `Input`과 `htmlFor`·`aria-describedby`가 자동으로 연결된다. 메뉴 내부의 작은 폼은 `size="sm"` |
| `Kbd` | `ui/` | 단축키 표시(검색 버튼의 ⌘K, 키 안내) |
| `Separator` | `ui/` | 구분선. 가로 구분선은 `divider`, 세로 구분선(툴바 버튼 묶음 사이)은 `border` 색 |
| `FilterChip` | `ui/` | 필터 탭 알약 (활성 = `bg-selected text-selected-text`, 비활성 = `bg-surface-alt text-fg-muted`, 테두리 없음) |
| `FilterChipGroup` | `ui/` | `FilterChip`을 감싸는 줄. 모바일은 한 줄 가로 스크롤, `md` 이상은 줄바꿈 |
| `TagBadge` | `ui/` | 전역 공용 뱃지 — 게시글 태그(`#` 자동), 뉴스 소스 라벨·검색 미리 보기의 시리즈 이름(`hash={false}`)이 공유. 스타일은 하나 |
| `DropdownMenu` | `ui/` | 드롭다운 (ESC/외부클릭 닫기). `trigger`는 render prop — 받은 props를 실제 버튼에 펼친다 |
| `Modal` / `ToastContainer` | `ui/` | 전역 모달/토스트 (Zustand 스토어 연동) |
| `Tooltip` / `Skeleton` | `ui/` | 툴팁 / 로딩 스켈레톤 |
| `Spinner` | `ui/` | **모든 스피너의 단일 출처** — size: sm/md. 들어올 내용의 모양을 미리 그릴 수 있으면 `Skeleton`, 자리는 잡혔고 기다림만 알리면 될 때 `Spinner` |
| `LinkPendingSpinner` | `ui/` | `next/link` 안에 넣으면 그 링크로 이동하는 동안 스피너를 보여준다(`useLinkStatus`). `overlay`는 크기가 고정된 칸을 덮는다. `NavLinks`·`FilterChip`·`Pagination`이 쓴다 |
| `ActiveIndicator` | `ui/` | 선택된 항목 뒤로 미끄러져 이동하는 표시. `useActiveIndicator`의 ref를 컨테이너에 걸고 `aria-current`가 붙은 항목을 따라간다. 내비·필터 칩·목차가 쓴다 |

**승격 규칙**: 같은 구조를 **두 번째로** 작성하게 되는 순간이 공용화 시점이다. 컴포넌트로 추출해 `common/`(조합형) 또는 `ui/`(프리미티브)에 넣고, **이 표에 한 줄 추가한다.** 표에 없는 공용 컴포넌트는 다음 작업자에게 존재하지 않는 것과 같다.

**서버 컴포넌트가 기본이다.** `'use client'`는 훅·이벤트 핸들러·브라우저 API·Zustand 구독이 필요한 **최소 리프**에만 붙인다. 페이지 전체를 클라이언트로 만들지 않는다.

```text
page.tsx (서버)
  ├── PostList (서버)
  │     └── PostCard (서버 — 표시만)
  └── ViewCounter (클라이언트 — 마운트 시 조회수 증가)
```

| 디렉토리 | 용도 |
|---|---|
| `components/ui/` | 범용 프리미티브 (Modal, Tooltip, TagBadge) |
| `components/common/` | 도메인 무관 공통 (Pagination, ConfirmDialog) |
| `components/post/` | 게시글 도메인 |
| `components/news/` | 뉴스 도메인 |
| `components/project/` | 포트폴리오(`/portfolio`) 도메인. Windows 95 테마 컴포넌트(`Win95*`) 포함 |
| `components/editor/` | Tiptap 에디터 |
| `components/content/` | 게시글·뉴스·포트폴리오 본문과 에디터에서 공통으로 쓰는 렌더링 컴포넌트 (코드블록 프레임, Mermaid 도표). 특정 도메인에 두지 않는다 |
| `components/layout/` | SideNav, Footer 등 |

### 로딩 상태

**서버 응답을 기다리는 지점을 빈 화면으로 두지 않는다.** 아래 중 하나는 반드시 있어야 한다.

| 상황 | 수단 |
|---|---|
| 라우트 전환 | 누른 링크 안의 `LinkPendingSpinner`. **`(blog)` 그룹에는 `loading.tsx`를 두지 않는다** — 라우트 Suspense 경계가 생기면 정적 페이지까지 HTML에 스켈레톤을 먼저 싣고 본문은 스크립트로 바꿔 끼워, 첫 화면 LCP가 1초 넘게 늦어진다 |
| 페이지 일부 | `<Suspense>` + 스켈레톤 |
| 버튼·폼 제출 | `useTransition`의 `isPending`으로 비활성화 + 문구 변경. 아이콘 버튼은 스피너로 (`EditorActions` 참고) |
| 브라우저 전용 라이브러리 (mermaid 등) | 클라이언트 컴포넌트 + `Skeleton`. **정적 import하지 말고 그릴 때 `import()`로 받는다** — 안 쓰는 글의 번들까지 무거워진다 (`MermaidDiagram` 참고) |
| 이미지·영상 로드 | 미디어 뒤에 `Spinner`를 깔고 `onLoad`/`onLoadedData`에 걷는다. `onError`에서도 걷어야 영영 돌지 않는다 (`ProjectThumbnail` 참고) |
| 무거운 클라이언트 번들 | `next/dynamic`의 `loading` 옵션 |

---

## 서버 액션

순서를 지킨다: **권한 확인 → Zod 검증 → 로직 → `revalidatePath`**

반환은 예외를 던지지 말고 `ActionResult<T>`로 통일한다.

```ts
type ActionResult<T = void> =
  | { success: true; data?: T }
  | { success: false; error: string };
```

- 사용자에게는 일반적인 메시지만 반환한다. 내부 에러는 `console.error`로 서버 로그에만 남긴다
- `formData.get()` 결과를 그대로 쓰지 않는다. Zod로 파싱한 `data`만 사용한다
- 변경 후 필요한 경로만 최소한으로 `revalidatePath`한다

---

## 상태 관리

| 종류 | 도구 |
|---|---|
| 전역 UI (모달·토스트·사이드바) | Zustand — selector로 필요한 값만 구독 |
| 서버 데이터 초기값 | Server Component에서 조회해 props로 전달 |
| 서버 데이터 변경 | Server Action + `revalidatePath` |
| 낙관적 업데이트 | React 19 `useOptimistic` |
| 폼 · 로컬 UI | `useState` / `useActionState` |
| 필터 · 정렬 · 페이지 | `searchParams` (전역 상태로 만들지 않는다) |

---

## 스타일링

**다크모드는 없다.** 라이트 모드 전용이며 `dark:` 클래스를 쓰지 않는다. (도입 검토는 `docs/PLAN.md` T-405)

### 색

- **컴포넌트에서는 `globals.css`의 시맨틱 색상 토큰만 쓴다.** `blue-*`·`slate-*`·`gray-*` 같은 팔레트 이름을 클래스에 직접 쓰지 않는다. 강조색을 바꿀 때는 토큰 값만 수정한다. 토큰 목록과 값은 `docs/design-system.md`의 컬러 절에 있다
- 강조색은 `accent`(blue-600)다. 흰색 글자가 올라가는 배경에는 `bg-accent`, 링크·강조 글자에는 `text-accent-text`, 옅은 배경에는 `bg-accent-soft`를 쓴다
- **선택 상태**(활성 필터 칩, 현재 페이지, 눌린 토글)에는 `bg-selected text-selected-text`를 쓴다. `selected` 배경 위의 `accent-text`는 명암비가 4.2:1이라 기준에 미치지 못한다
- 키보드 포커스와 입력칸 포커스 테두리에는 `ring` 토큰을 쓴다
- 에러·성공 같은 상태 색상(`red-*`, `green-*`)과 어두운 코드 블록(`code-block*`, `mac-*`, `neutral-*`)은 토큰 체계에 포함하지 않는다
- 새 색상이 필요하면 팔레트 이름을 쓰지 말고 `@theme inline`에 시맨틱 토큰으로 추가한다. **임의의 hex 값을 새로 쓰지 않는다** (`bg-[#eee]`)

### 텍스트 계층

| 계층 | 클래스 | 용도 |
|---|---|---|
| primary | `text-fg` | 제목, 본문 |
| secondary | `text-fg-muted` | 날짜, 메타 정보, 힌트, 저작권 문구 |
| subtle | `text-fg-subtle` | placeholder, 장식용 아이콘·구분점 |

`fg-subtle`은 흰색 배경에서 명암비가 2.6:1이므로 **읽어야 하는 글자에는 쓰지 않는다.** `fg-muted`는 흰색 배경과 `surface-alt` 위에서만 기준(4.5:1)을 충족한다. `surface-muted`나 `accent-soft`처럼 색상이 있는 배경 위의 보조 글자에는 `text-fg-body`를 쓴다.

> 예외: 읽기 화면의 본문(`.prose`)에는 `prose-slate`의 `--tw-prose-body` = **slate-700**(`fg-body`와 같은 값)이 적용된다. 감싸는 div에 `text-fg`를 적용해도 본문에는 반영되지 않는다.

### 플랫 & 미니멀

선을 최소화하고 **배경색 차이로 영역을 구분한다.** 진한 테두리와 강한 그림자를 기본값으로 쓰지 않는다.

- Badge·Callout류는 테두리 없이 옅은 배경만 쓴다 (`TagBadge`: `bg-accent-soft text-accent-text`)
- 구분선에는 `border-divider`, 카드·입력칸 경계에는 `border-border`를 쓴다
- 모서리는 세 단계만 쓴다: `rounded-tag`(뱃지·인라인 코드) / `rounded-control`(버튼·입력칸·메뉴 항목) / `rounded-surface`(패널·카드·드롭다운·모달). 알약 모양·원형에는 `rounded-full`을 쓴다
- 그림자는 **실제로 떠 있는 요소**에만 쓴다: `shadow-raised`(sticky 툴바) / `shadow-float`(드롭다운·토스트·FAB) / `shadow-overlay`(모달·검색·드로어). 평면 카드에는 쓰지 않는다

### 반응형

화면은 세 구간으로 구분한다. 브레이크포인트는 Tailwind 기본값을 사용한다.

| 구간 | 범위 | 내비게이션 |
|---|---|---|
| 모바일 | `md`(768px) 미만 | `MobileHeader` + 드로어 |
| 태블릿 | `md` 이상 `lg`(1024px) 미만 | `MobileHeader` + 드로어 |
| 데스크톱 | `lg` 이상 | 고정 `SideNav`. `2xl`(1536px) 이상에서는 게시글 목차가 본문 오른쪽 여백에 붙는다 |

- 모바일 화면을 기준으로 작성하고 `md:`·`lg:`를 사용해 넓은 화면에 맞춘다
- **레이아웃 치수는 `globals.css`의 레이아웃 토큰만 사용한다.** 헤더 높이, 사이드 네비 폭, 본문 좌우 여백 같은 값을 `h-14`, `px-6`처럼 숫자로 직접 쓰지 않는다. 구간마다 달라지는 값(`gutter`, `page-top`, `float`)은 토큰 안에서 바뀌므로 `md:px-8` 같은 분기도 쓰지 않는다. 토큰 목록은 `docs/design-system.md`의 레이아웃 절에 있다
- **요소 사이의 세로 간격에는 관계에 맞는 spacing 토큰을 쓴다.** 관계가 멀수록 큰 토큰을 쓴다: `section`(페이지 내 섹션 사이) > `block`(페이지 헤더와 본문, 글 헤더와 본문) > `group`(섹션 제목과 목록, 구분선 아래) > `stack`(제목과 그 아래 메타·뱃지) > `tight`(제목과 한 줄 설명). 배경이 있는 영역의 안쪽 여백에는 `panel`, 목록 행의 위아래 여백에는 `row`(제목 한 줄짜리 촘촘한 목록은 `row-dense`)를 쓴다. 버튼 안쪽이나 아이콘과 글자 사이처럼 컴포넌트 내부 간격에만 Tailwind 숫자(`gap-2`, `px-3`)를 쓴다
- 페이지 제목 h1에는 `page-title` 유틸리티를 쓴다
- flex 행 안에서 줄어들어야 하는 본문 항목에는 `min-w-0`을 붙인다. 없으면 코드블록의 긴 줄이 모바일에서 페이지 전체를 가로로 밀어낸다

### 그 외

- **인라인 `style`은 런타임 계산값에만** 쓴다. 정적인 값은 전부 Tailwind 유틸리티로 (허용 예: 스켈레톤의 동적 너비)
- 본문 타이포(`.prose`) 오버라이드는 `globals.css`가 단일 출처다. `prose`는 `PostContent`(읽기)·`TiptapEditor`(편집)·뉴스 상세 래퍼 세 곳에만 붙인다. **한 본문에 두 번 겹치지 않는다** — 중첩되면 안쪽 `.prose`가 자기 `font-size`를 다시 선언해 바깥 `prose-lg`가 죽는다. `.prose` 오버라이드에 `!important`나 긴 선택자를 쓰지 않는다(레이어 밖이라 무조건 이긴다)
- **Pretendard는 `pretendard` 패키지의 dynamic-subset CSS를 루트 `layout.tsx`에서 import한다.** CDN CSS를 `@import`하면 렌더링을 막는 외부 요청이 한 단계 더 생긴다
- **`italic`을 쓰지 않는다.** Pretendard에 이탤릭이 없어 합성 oblique가 나오고 한글에서 뭉개진다
- 아이콘은 **`lucide-react`만** 쓴다. 다른 아이콘 라이브러리를 추가하지 않는다
- 버튼 커서는 `globals.css`가 전역으로 정한다 (`button:not(:disabled)`·`select:not(:disabled)`·`summary` → pointer, `:disabled` → not-allowed). 컴포넌트마다 `cursor-pointer`를 다시 붙이지 않는다

### 모션

화면은 조용하게 두고, 움직임은 **사용자 행동에 대한 피드백**(hover·눌림·포커스·선택 변경·열림)에만 사용한다.

- 사용자 행동 없이 혼자 도는 장식 애니메이션이나 첫 화면 콘텐츠의 등장 애니메이션은 넣지 않는다. LCP가 늦어진다
- 새 효과를 만들기 전에 `docs/design-system.md` 모션 절에 정의된 인터랙션 패턴(눌림, `ActiveIndicator`, `animate-pop-in`·`animate-fade-in`, `link-text` 등)을 먼저 확인한다. 모션 라이브러리를 추가하지 않고 CSS(transition, keyframes, `@starting-style`, scroll-driven animation)로 처리한다
- 모든 모션은 `prefers-reduced-motion`을 준수한다(`motion-reduce:`). 단, 스크롤을 그대로 반영하는 읽기 진행 막대는 예외다
- 기본 트랜지션에는 `transition-colors`를 사용한다. duration·easing을 별도로 지정하지 않으면 `--duration-base`(200ms)와 `ease-standard`가 적용된다. 길이를 조정해야 할 때는 `duration-fast`(눌림 같은 짧은 피드백)·`duration-slow`(패널 열림, 위치 이동)만 사용하고 `duration-300` 같은 숫자 값은 사용하지 않는다. 복잡한 애니메이션만 `globals.css`에 `@keyframes`로 정의한다
- 본문 밖의 텍스트 링크에는 `link-text`를 사용한다. `hover:underline`처럼 밑줄이 갑자기 나타나게 하지 않는다

### 예외: `/portfolio`의 Windows 95 테마

`(portfolio)` 라우트 그룹에만 Windows 95 탐색기 스타일을 적용한다. 이 화면에서는 위 규칙 중 일부를 다르게 적용한다. 블로그의 다른 화면에는 이 스타일을 적용하지 않는다.

- **입체 테두리와 그림자를 쓴다.** 플랫 규칙 대신 `globals.css`의 `win-raised`·`win-sunken`·`win-pressed` 유틸리티를 쓴다. 색상은 `win-*` 토큰만 쓴다
- **주황색을 유지한다(블로그 강조색 `accent`와 별개다).** 바탕화면·제목줄·선택 표시에는 `win-desktop`·`win-title`(orange 계열)을 쓴다
- **버튼은 `Win95Button`을 쓴다.** 이 화면에서는 `ui/Button` 대신 쓰고, 다른 화면에서는 쓰지 않는다
- **폴더·문서 아이콘은 `Win95Icons`의 SVG를 쓴다.** 나머지 아이콘은 기존대로 `lucide-react`를 쓴다
- **글꼴은 Galmuri11 12px로 통일한다.** 사용자가 작업 표시줄에서 창 본문을 확대할 수는 있지만(100·125·150·200%), 기본 크기는 12px로 유지한다. 확대는 `font-size` 대신 본문 래퍼의 CSS `zoom`으로 처리해 글자와 도표, 이미지를 같은 비율로 키운다. 글꼴은 창 테두리부터 프로젝트 문서 본문까지 모두 적용한다. Galmuri는 `(portfolio)/layout.tsx`에서만 불러오고, mermaid 도표에도 `DiagramFigure`의 테마 지시문으로 같은 글꼴을 적용한다
- **프로젝트 문서는 Windows 95 문서처럼 꾸민다.** 섹션 제목은 주황색 제목 표시줄로, 기본 정보와 과제는 그룹 상자(`fieldset`)로, 성과 수치는 검은 배경의 LCD 패널로 표시하고, 이미지·도표는 안으로 파인 테두리의 프레임에 넣는다.
- 포트폴리오의 실제 경로는 `/portfolio` 하나다. 창은 가상 경로(`about`, `project`, `project/<slug>`)로 열고 `useWin95Windows`의 `open`·`close`·`focus`로 제어한다. 창마다 라우트를 새로 만들지 않는다. 외부에서 특정 창을 열어야 하면 `/portfolio?open=<가상 경로>` 링크를 쓴다
- 창의 닫기 버튼은 해당 창만 닫는다. 최소화 버튼은 창을 언마운트하지 않고 숨기므로 다시 열어도 스크롤 위치가 유지된다. 작업 표시줄에서 맨 앞에 있는 창의 버튼을 누르면 최소화되고, 다른 창의 버튼을 누르면 해당 창이 맨 앞으로 온다. 맨 왼쪽의 "블로그" 버튼은 항상 `/`로 이동한다
- 최대화 버튼이나 제목줄 더블클릭으로 창을 최대화하거나 이전 크기로 되돌린다. 최대화한 창은 크기를 숫자로 지정하지 않고 `inset-0`으로 배치해 브라우저 크기에 맞춰지게 한다. 복원할 때 쓸 위치와 크기는 `x`·`y`·`width`·`height`에 그대로 남긴다. 최대화 상태에서는 끌기와 크기 조절을 막는다
- 창 가장자리 4곳과 모서리 4곳을 끌어 크기를 바꾼다(최소 240×160). 크기를 조절하는 동안에는 창 본문의 `pointer-events`를 끈다. 그렇지 않으면 커서가 iframe(DOOM) 위로 들어갈 때 끌기가 끊긴다
- 폭이 640px 미만(`COMPACT_WIDTH`)이면 창을 바탕화면에 꽉 채워 앱 화면처럼 연다. 끌기·최소화·최대화·크기 조절·주소창·상태 표시줄은 없고, 제목줄의 ← 버튼으로 닫는다. 창을 열 때마다 `history.pushState`로 기록을 하나씩 추가해 휴대폰에서 뒤로 가기를 누르면 맨 위 창이 닫히게 한다. 코드에서 창을 닫을 때도 `close`를 거쳐야 쌓인 기록 수와 열린 창 수가 어긋나지 않는다
- 화면은 뷰포트 크기(`fixed inset-0`)로 고정하고 문서는 스크롤하지 않는다. 내용이 길면 창 본문만 스크롤하며, 스크롤바는 `win-scrollbar` 클래스를 쓴다
- 창은 제목줄을 끌어 옮긴다. 위치는 `left`/`top`으로 준다 — `transform`을 쓰면 창 안의 `position: fixed` 요소(프로젝트 미리 보기)가 창 기준으로 잡혀 커서를 따라가지 못한다
- 아이콘은 한 번 클릭하면 열린다. 더블클릭은 웹에서 사용자가 알아차리기 어렵고 터치 환경에서는 쓸 수 없다

---

## 글쓰기 — 주석 · 문서 · 커밋 메시지 · PR

한국어로 작성하는 글은 **Codex로 다듬어 실제 한국 개발자가 쓰는 자연스러운 표현으로** 남긴다. 코드 주석, `docs/`·`AGENTS.md` 같은 문서, 커밋 메시지, PR 제목과 본문이 대상이다.

에이전트가 작성한 한국어에는 번역투가 섞이기 쉽다("~에 대한", "~을 수행한다", "~되어진다"). 한국 개발자가 읽는 글인 만큼 현업에서 자연스럽게 쓰는 표현으로 다듬는다.

초안을 작성한 뒤 stdin으로 넘기고, 결과를 검토해 반영한다.

```bash
cat draft.md | codex exec -s read-only --ephemeral --skip-git-repo-check -o polished.md \
  "아래 글을 한국 현업 개발자가 주석·문서·커밋 메시지·PR에 실제로 쓰는 자연스러운 표현으로 다듬어라. \
번역투를 없애고 의미·구조·마크다운은 바꾸지 마라. 코드, 식별자, 경로, 명령어는 그대로 둔다. 다듬은 글만 출력하라."
```

- **의미는 초안을 기준으로 한다.** Codex가 사실이나 범위를 바꿨다면 해당 부분은 되돌린다. 문장만 다듬게 하고 내용 판단은 맡기지 않는다
- **식별자·파일 경로·커밋 타입 접두어(`feat:`, `docs:`)는 건드리지 않는다**
- **비밀값은 넘기지 않는다.** `.env*` 값이나 토큰이 포함된 글은 전달하기 전에 삭제한다
- 한 줄짜리 짧은 주석까지 매번 돌릴 필요는 없다. 문장이 두 개 이상이거나 다른 사람이 읽을 글(문서·커밋·PR)은 반드시 거친다
- Codex를 사용할 수 없는 환경이라면 조용히 건너뛰지 말고, 다듬지 못했다고 알린다

---

## 참고 문서

| 문서 | 내용 |
|---|---|
| `supabase/schema.sql` | **DB 스키마의 원본** — 전체가 idempotent한 단일 파일. 변경은 이 파일을 고치고 라이브 DB에 실행 |
| `docs/PLAN.md` | 개선 백로그와 결정 로그. **작업 전에 관련 항목이 있는지 확인하라** |
| `docs/architecture.md` | 기술 스택, 코드 진입점, 라우트 그룹, 데이터 흐름 |
| `docs/database.md` | 테이블·RPC 읽기용 요약 |
| `docs/features.md` | 인증·게시글·뉴스·SEO 동작 명세 |
| `docs/editor.md` | Tiptap 확장 |
| `docs/design-system.md` | 컬러, 타이포그래피, 컴포넌트 레시피 |

코드를 바꾸면 해당 스펙 문서도 같이 갱신한다. 문서가 코드와 어긋나면 다음 작업자가 그 문서를 믿고 잘못된 코드를 쓴다.

문서에는 현재 동작과 규칙만 적는다. 변경 이력, 완료된 항목, 과거 사례는 남기지 않는다. 결정 근거는 `docs/PLAN.md`의 결정 로그에만 기록한다.

---

## AI 에이전트에게

- **이 문서와 어긋나는 코드를 발견하면 고치기 전에 알린다.** 문서가 틀렸을 수도 있다.
- **스펙 문서와 코드가 다르면 코드가 정답이다.** 문서를 고치고, 고쳤다고 알린다.
- 즉석에서 해결하기 어려운 문제를 발견하면 `docs/PLAN.md`에 항목으로 남긴다. 조용히 넘기지 않는다.
- 규칙에 예외를 두어야 한다면 **이유를 코드 주석에 남긴다.** 다음 사람이 "왜 여기만 다르지"로 시간을 쓰지 않게.
