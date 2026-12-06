# 디자인 시스템

> **범위**: 컬러, 타이포그래피, 레이아웃, 컴포넌트 스타일 레시피.
> 스타일 **규칙**(3단 텍스트 계층, 플랫 원칙, 임의 hex 금지 등)의 원본은 저장소 `AGENTS.md`의 스타일링 섹션이다. 여기에는 구체적인 값을 담는다.

## 디자인 방향

- **조용한 화면, 반응하는 손끝** — 흰 바탕에 선을 최소화해 화면을 깔끔하게 구성하고, 움직임은 hover·press·focus·상태 전환처럼 사용자 행동에 대한 피드백으로만 사용한다. 결정 근거는 `PLAN.md` D-011
- **라이트 모드 전용** (다크 모드 없음, `dark:` 클래스 금지)
- 상단 여백을 넉넉히 둬 세로로 시원한 느낌을 준다. 데스크톱 내비게이션은 사이드에 배치한다.

## 컬러

컴포넌트에는 아래 **시맨틱 토큰만** 사용한다(`bg-accent`, `text-fg-muted`처럼). 값은 `globals.css`의 `@theme inline`에 정의되어 있으며, 강조색은 Tailwind `blue`, 배경 회색은 `slate`에서 가져온다.

### 강조색

| 토큰 | 값 | 용도 |
|---|---|---|
| `accent` | `blue-600` | 흰 글자를 올리는 배경 — 주 버튼, FAB, 활성 표시 |
| `accent-hover` | `blue-700` | 주 버튼 hover |
| `accent-text` | `blue-600` | 링크, 강조 글자, 뱃지 글자, 로고 `.log` |
| `accent-soft` | `blue-50` | 뱃지·인용 배경, 메뉴 항목 hover |
| `selected` | `blue-100` | 선택 상태 배경 — 활성 필터 칩, 현재 페이지, 눌린 토글, 텍스트 선택색 |
| `selected-text` | `blue-700` | 선택 상태 글자 |
| `ring` | `blue-500` | 키보드 포커스 아웃라인, 입력칸 포커스 테두리 |
| `shimmer-sky` / `shimmer-indigo` | `sky-400` / `indigo-600` | `Button` shimmer의 띠(primary). outline·ghost는 `-soft`(`sky-200` / `indigo-200`) |

대비(흰 배경 기준)는 `accent-text`가 5.2:1, `accent-soft` 위에서는 4.8:1이다. `selected` 위에서는 `accent-text`가 4.2:1로 낮아지므로 선택 상태 글자에는 `selected-text`(5.5:1)를 사용한다.

### 바탕·글자·선

| 토큰 | 값 | 용도 |
|---|---|---|
| `surface` | `white` | 기본 배경 |
| `surface-alt` | `slate-50` | 패널·목차·필터 칩 비활성 배경, 목록 행 hover |
| `surface-muted` | `slate-100` | 스켈레톤, 인라인 코드, ghost 버튼 hover |
| `surface-disabled` | `slate-300` | 비활성 주 버튼 |
| `inverse` | `slate-900` | 툴팁 같은 어두운 면 |
| `fg` | `slate-900` | 제목, 본문 |
| `fg-body` | `slate-700` | 읽기 본문, 색이 있는 배경 위의 보조 글자 |
| `fg-muted` | `slate-500` | 날짜, 메타 정보 |
| `fg-subtle` | `slate-400` | placeholder, 장식 아이콘 — 읽어야 하는 글자에는 쓰지 않는다(2.6:1) |
| `border` | `slate-200` | 카드·입력칸 경계 |
| `divider` | `slate-100` | 목록·섹션 구분선 |

`fg-muted`는 흰 배경(4.8:1)과 `surface-alt`(4.6:1) 위에서만 기준을 충족한다. `surface-muted`(4.3:1)와 `accent-soft`(4.4:1) 위의 보조 글자에는 `fg-body`를 사용한다 — 검색 미리 보기에서 선택된 항목의 메타 정보와 인용 블록 글자가 이에 해당한다.

### 토큰 체계 밖의 색

| 용도 | 값 |
|---|---|
| 에러/삭제 | `red-*` (`Button` destructive, 토스트, 에러 메시지) |
| 성공 | `green-*` (토스트) |
| 어두운 코드블록 | `code-block`, `code-block-header`, `mac-*`, `neutral-*` 토큰·클래스 |

`/portfolio`의 Windows 95 화면은 `win-*` 토큰을 쓰고 주황 계열을 유지한다.

| 토큰 | 값 | 용도 |
|---|---|---|
| `win-desktop` | `orange-500` | `/portfolio` 바탕화면 |
| `win-title` → `win-title-end` | `orange-700` → `orange-500` | `/portfolio` 창 제목줄 그라데이션, 선택 표시 |
| `win-face` · `win-light` · `win-shadow` · `win-dark` | `#c0c0c0` · `#dfdfdf` · `#808080` · `#0a0a0a` | `/portfolio` 창·버튼 면과 입체 테두리 (`win-raised`·`win-sunken`·`win-pressed` 유틸리티) |
| `win-folder` · `win-folder-edge` | `#f8d775` · `#c8a238` | `/portfolio` 폴더 아이콘 |

## 타이포그래피

| 용도 | 폰트 | Tailwind 클래스 |
|---|---|---|
| 본문 | Pretendard Variable | `font-sans` |
| 코드 | Geist Mono | `font-mono` |

**기울임(`italic`)은 쓰지 않는다.** Pretendard에는 이탤릭이 없어 브라우저가 합성한 oblique가 적용되고, 한글에서 특히 뭉개진다. 강조는 굵기·색으로 한다.

**텍스트 선택색은 `selected`** (`::selection`, 전역). 코드블록은 어두운 표면이므로 `accent/30`을 따로 쓴다.

### 크기 체계

| 용도 | 클래스 | 예시 |
|---|---|---|
| 페이지 제목 | `page-title` (24px → `md` 이상 30px, bold) | 게시글 제목 |
| 본문 제목 (H1 대응 h2) | `text-2xl font-bold` | 에디터 내 # 헤딩 |
| 본문 부제목 (H2 대응 h3) | `text-xl font-bold` | 에디터 내 ## 헤딩 |
| 본문 소제목 (H3 대응 h4) | `text-lg font-bold` | 에디터 내 ### 헤딩 |
| 본문 | `text-base` | 게시글 본문 |
| 캡션/메타 | `text-sm text-fg-muted` | 날짜, 태그 |
| 작은 텍스트 | `text-xs text-fg-muted` | 카운터, 힌트 |

### 본문 스타일 (.prose)

- 읽기 화면(게시글 상세·뉴스 상세)의 본문 타이포는 `globals.css`의 `.prose` 오버라이드가 **단일 출처**다
- 페이지별 인라인 `prose-*` 체인을 만들지 않는다
- `prose` 클래스가 붙는 곳은 세 군데뿐이다: `PostContent`(게시글 읽기, 서버), 뉴스 상세의 `ReactMarkdown` 래퍼, `TiptapEditor`의 ProseMirror 요소(편집). **한 본문에 두 번 겹치지 않는다** — 안쪽 `.prose`가 자체 `font-size: 1rem`을 다시 선언해 바깥 `prose-lg`를 무력화한다

**오버라이드가 우선하는 이유**: `globals.css`의 `.prose` 규칙은 `@layer` **밖**에 있고, typography 플러그인 규칙은 `@layer utilities` 안에 있다. 레이어 밖 스타일은 특이도와 관계없이 항상 레이어 안의 스타일보다 우선한다. 게다가 플러그인은 선택자를 `:where()`로 감싸 특이도를 `(0,1,0)`으로 낮춘다. **따라서 `.prose` 오버라이드에는 `!important`도, 긴 선택자도 쓰지 않는다.** `.prose li > p`면 충분하다.

**읽기 본문 글자색은 `slate-700`(`fg-body`와 같은 값)이다.** 세 곳 모두 `prose-slate`를 쓴다. typography가 `--tw-prose-body`를 `.prose` 요소에 직접 선언하므로 감싸는 div의 `text-fg`는 본문에 적용되지 않는다. 헤딩은 `--tw-prose-headings` = slate-900.

**링크는 `accent-text`.** `.prose { --tw-prose-links }`로 지정한다.

> 📌 **본문 크기가 나뉘어 있다**: 뉴스 상세는 `md` 이상에서 `prose-lg`(18px), 게시글 상세(`PostContent`)와 편집 화면(`TiptapEditor`)은 16px다. 통일 여부는 `PLAN.md` T-314.

### 목록 (ul / ol)

Tiptap의 listItem은 항상 `<li><p>…</p></li>`로 렌더링된다. typography는 li 안 문단의 `:first-child`에 위쪽 마진을, `:last-child`에 아래쪽 마진을 `1.25em`씩 주는데, **문단이 하나뿐이면 같은 `<p>`에 두 규칙이 동시에 적용된다.** 그래서 아래처럼 `li > p`의 마진을 0으로 둔다.

| 항목 | 값 | 비고 |
|---|---|---|
| `li > p` 위·아래 마진 | `0` | 위쪽 이중 마진 방지 |
| `li > p + p` | `0.75em` | 문단이 여럿인 항목만 사이를 띄운다 |
| `li` 위·아래 마진 | `0.25em` | 항목 간격 |
| `ul`/`ol` 들여쓰기 | `padding-inline-start: 1.5em` | 본문과 구분되도록 (typography 기본 1.625em) |
| 중첩 목록 마진 | `0.25em` | |

**마커는 `color: inherit` — 본문과 같은 색이다.** 들여쓰기로 구분한다.

### 인용·주석 블록 (blockquote)

플랫 원칙에 따라 **테두리 없이 배경만** 쓴다 — `accent-soft` 배경, `0.75rem` 모서리, `padding: 1rem 1.25rem`, 글자 `fg-body`.

- 기울임 제거 (위 폰트 항목 참조). typography 기본값인 `font-weight: 500`도 400으로 되돌린다
- `> **주의**` 같은 머리말이 묻히지 않도록 `blockquote strong`만 `fg`
- `accent-soft` 위의 `fg-muted`는 4.4:1로 기준에 못 미친다. 글자를 `fg-muted`로 낮추지 마라

### 테이블

플랫 원칙: **세로선·전체 격자 없이 가로 구분선만 쓴다.** 에디터와 읽기 화면은 같은 `.prose` 테이블 스타일을 쓴다.

| 요소 | 스타일 |
|---|---|
| 셀 (`th`, `td`) | `padding: 0.625rem 0.75rem`, 좌측 정렬, `border-bottom: 1px divider` |
| 헤더 (`th`) | `surface-alt` 배경, `fg` 글자, `font-semibold` |
| 마지막 행 | 아래 구분선 없음 |
| 글자 | `text-sm`, `line-height: 1.5`, 셀 안 `p` 마진 0 |

**Tiptap 테이블에는 `thead`가 없다** — 첫 행이 `<th>`로 `tbody` 안에 들어간다. typography의 `thead th` 규칙이 적용되지 않으므로 `.prose th`를 직접 지정한다.

**넓은 표는 `.tableWrapper` 안에서만 스크롤한다.** 에디터는 `resizable: true` 노드뷰가 표를 `<div class="tableWrapper">`로 감싸고, 읽기 화면은 `PostContent`의 `table` 매핑이 같은 래퍼를 직접 만든다. 이 클래스에 `overflow-x: auto`가 없으면 모바일에서 페이지 전체가 가로로 밀린다. 표 바깥 마진(`1.5rem 0`)은 래퍼가 가진다.

### 인라인 코드

`surface-muted` 배경 + `accent-text` 글자(4.7:1).

### 코드블록

어두운 표면(`code-block` 토큰) + Mac 헤더는 의도한 대비 요소다. 프레임 마크업은 `CodeBlockFrame` 하나가 단일 출처이며, 에디터 NodeView와 읽기 화면(`StaticCodeBlock`)이 공유한다. **그림자는 쓰지 않는다** — 배경 대비만으로 충분히 구분되며, "그림자는 떠 있는 요소에만" 규칙의 예외가 아니다. 구문 강조 테마는 `layout.tsx`가 `highlight.js/styles/atom-one-dark.css`를 전역으로 로드한다. 테마의 주석색은 배경 대비가 2.75:1이라 `globals.css`에서 `gray-400`으로 덮고 기울임도 끈다. 헤더의 언어 이름은 `text-neutral-400`이다.

## 에디터 전용 스타일

테이블 기본 스타일은 위 "테이블"과 같다. 편집 화면에만 있는 스타일은 아래 두 가지다.

- **선택된 셀** (`.ProseMirror .selectedCell`): `selected` 배경
- **열 너비 리사이저 핸들** (`.column-resize-handle`): 4px `ring` 막대

## 레이아웃

화면은 모바일(`md` 미만), 태블릿(`md` 이상 `lg` 미만), 데스크톱(`lg` 이상) 세 구간으로 구분한다. 데스크톱에서만 고정 사이드 네비를 사용하고, 모바일과 태블릿에서는 상단 헤더와 드로어를 사용한다. 두 구간은 여백과 글자 크기로 구분한다.

### 레이아웃 토큰

레이아웃 치수는 `globals.css`의 `@theme`에 spacing 토큰으로 정의하고, 실제 값은 `:root`의 `--layout-*` 변수에 둔다. 구간마다 달라지는 값은 `:root`에서 `@variant md`·`@variant lg`로 바꾸므로 컴포넌트에서는 `px-gutter`처럼 토큰 하나만 쓰면 된다.

| 토큰 | 유틸리티 예 | 모바일 | 태블릿 | 데스크톱 | 용도 |
|---|---|---|---|---|---|
| `header` | `h-header`, `pt-header` | 56px | 56px | — | `MobileHeader` 높이, 그만큼 본문을 내린다 |
| `sidenav` | `w-sidenav`, `lg:pl-sidenav` | — | — | 256px | `SideNav` 폭, 그만큼 본문을 민다 |
| `drawer` | `w-drawer` | 288px | 288px | — | 모바일 드로어 폭 |
| `gutter` | `px-gutter`, `-mx-gutter` | 16px | 32px | 24px | 본문·헤더·푸터 좌우 여백 |
| `page-top` | `pt-page-top` | 32px | 48px | 96px | 본문 위 여백 |
| `float` | `right-float`, `bottom-float` | 16px | 24px | 24px | FAB·`EditorActions`·토스트와 화면 가장자리 사이 거리 |
| `content` | `max-w-content` | 720px | 720px | 720px | 블로그 본문 최대 폭. `(blog)/layout.tsx`의 `<main>` 안쪽 래퍼 한 곳에만 걸고, 페이지에서는 따로 `max-w`를 걸지 않는다. 푸터도 같은 폭을 쓴다 |
| `fab` | `size-fab` | 56px | 56px | 56px | FAB와 `EditorActions` 제출 버튼 크기 |
| `below-header` | `top-below-header` | header + float | | | 모바일 토스트 위치 (헤더 바로 아래) |
| `beside-fab` | `md:right-beside-fab` | | float × 2 + fab | | 태블릿 이상 토스트 위치 (FAB 열 왼쪽) |

### 데스크톱 (≥ 1024px)

```
┌────────────┬─────────────────────────────────────────┐
│            │              pt-page-top                │
│   SideNav  │                                         │
│   (fixed)  │         Main Content Area               │
│            │         px-gutter                       │
│ w-sidenav  │         max-w-content (720px)           │
│            │                                         │
│   Logo     │                                         │
│   ─────    │                                         │
│   Home     │                                         │
│   Posts    │                                         │
│   News     │                                         │
│            │              Footer                     │
└────────────┴─────────────────────────────────────────┘
```

게시글 상세에서는 `2xl`(1536px) 이상일 때 본문 폭 밖 오른쪽 여백에 목차(`TableOfContents`, `w-56`)를 고정한다. 그보다 좁으면 본문 오른쪽 여백이 목차 폭보다 좁아서 본문 위 접이식 패널로 보여준다.

### 모바일·태블릿 (< 1024px)

```
┌───────────────────────────────┐
│  Logo                      ☰  │  ← MobileHeader (fixed, h-header)
├───────────────────────────────┤
│                               │
│        Main Content           │
│        px-gutter              │
│                               │
├───────────────────────────────┤
│          Footer               │
└───────────────────────────────┘
```

- 햄버거 버튼을 누르면 오른쪽에서 드로어가 열린다. 닫힌 드로어에는 `inert`를 걸어 포커스를 받지 않게 한다
- FAB는 `z-30`이므로 드로어(오버레이 `z-40`, 패널 `z-50`)에 가려진다
- 토스트는 모바일에서는 헤더 아래에 전체 폭으로, 태블릿 이상에서는 FAB 열 왼쪽에 표시한다
- 필터 칩 줄(`FilterChipGroup`)은 모바일에서는 한 줄로 가로 스크롤하고, `md` 이상에서는 여러 줄로 감싼다
- `NewsCard`는 모바일에서 제목을 최대 2줄까지 먼저 보여 주고, 그 아래에 소스와 날짜를 둔다
- `AdjacentNav`는 모바일에서 이전/다음 글을 한 열로 쌓는다
- 게시글 목차는 `xl` 미만에서 본문 위 접이식 패널(`CollapsiblePanel`)로 표시한다

## 컴포넌트 스타일

### 버튼 (Button)

**모든 버튼은 `ui/Button` 하나를 쓴다.** 페이지 안에서 `<button className="bg-accent …">`를 다시 만들지 않는다.

`href`를 주면 `next/link`로, 없으면 `<button type="button">`으로 렌더링한다. `className`은 `cn`(tailwind-merge)으로 병합되므로 개별 override도 안전하다.

| variant | 스타일 | 사용처 |
|---|---|---|
| `primary` (기본) | `bg-accent text-white hover:bg-accent-hover`, disabled `bg-surface-disabled` | 게시하기/수정하기, 다시 시도, 홈으로, 확인, 테이블 생성 |
| `outline` | `border border-border bg-surface text-fg hover:bg-surface-alt` | 임시저장, 내보내기, 수정, 전체 글 보기, 로그인 |
| `ghost` | `text-fg-muted hover:bg-surface-muted hover:text-fg` | 취소, 뒤로가기, 아이콘 버튼 전반, 에디터 툴바 |
| `destructive` | `bg-red-500 text-white hover:bg-red-600` | 게시글 삭제, 삭제 확인 |

| size | 스타일 |
|---|---|
| `sm` | `h-9 px-4 text-sm` |
| `md` (기본) | `h-10 px-4 text-sm` |
| `icon` | `h-9 w-9` — 정사각 아이콘 전용 |

공통 베이스: `inline-flex items-center justify-center gap-1.5 rounded-control font-medium transition-colors`

**토글은 `aria-pressed`로 표현한다.** `ghost`에 `aria-pressed:bg-selected aria-pressed:text-selected-text`가 들어 있어, 에디터 툴바·Mermaid Code/Preview 토글이 별도 variant 없이 활성 스타일을 얻는다. 상태도 접근성 트리에 함께 반영된다.

```tsx
<Button variant="ghost" size="icon" aria-pressed={editor.isActive('bold')} title="Bold">
  <Bold className="h-5 w-5" />
</Button>
```

에러/404 페이지의 주 액션도 `primary`를 쓴다.

**커서는 컴포넌트가 아니라 `globals.css`가 전역으로 정한다**: `button:not(:disabled), select:not(:disabled)` → `pointer`, `button:disabled` → `not-allowed`. 컴포넌트마다 `cursor-pointer`를 붙이지 않는다.

- 위험한 아이콘 버튼은 `variant="ghost"` + `text-red-500 hover:bg-red-50`
- 본문 외부의 텍스트 링크에는 Button 대신 `<Link className="link-text">`를 쓴다. 밑줄 영역을 미리 확보하고 hover 시 밑줄 색상만 바꿔 밑줄이 서서히 나타나게 한다

### Button을 쓰지 않는 예외

- `layout/ProfileButton` — 사이드바의 '행'이므로 `NavLinks`와 같은 스타일을 쓴다. 두 컴포넌트는 `lib/constants/nav.ts`의 `NAV_ROW_CLASS`·`NAV_ROW_IDLE_CLASS`를 공유한다
- `layout/FloatingActionButton`, `common/Pagination`, `ui/FilterChip` — FAB·페이지 링크·필터 알약마다 고유한 형태가 있다
- `editor/TagInputField`의 태그 칩 안 X, `editor/SeriesOrderList`의 드래그 핸들, `ui/DropdownMenu.Item` — 상위 컴포넌트에 종속된 내부 요소

### 카드

목록 카드(PostCard, NewsCard)는 박스가 아니라 **플랫 리스트 항목**이다. 행 구조는 `common/RowList`(구분선 `divide-y divide-divider`)와 `common/RowLink`(한 줄짜리 행)가 맡고, 카드는 내부 콘텐츠만 렌더링한다. 테두리·그림자·배경 박스는 쓰지 않는다.

- hover 시 행 전체에 `surface-alt` 배경이 적용되고, 제목은 `group-hover:text-accent-text`로 색상이 바뀐다. `accent-soft`를 적용하면 메타 정보의 `fg-muted`가 기준을 충족하지 못한다
- 여백(`px-3 py-row`)은 article이 아니라 링크에 적용해 배경이 구분선 사이를 빈틈없이 채우도록 하고, `-mx-3`으로 텍스트 시작선을 목록 밖 요소와 맞춘다
- 제목이 한 줄인 목록(`NewsCard`)은 `dense`로 `py-row-dense`를 쓴다

`PostCard`에는 본문 요약·태그·시리즈를 넣지 않는다. 제목 아래 한 줄에 날짜·조회수를 `text-fg-muted` 텍스트로 표시한다. 시리즈는 게시글 상세의 시리즈 목록과 검색 미리 보기에서 보여준다. 태그는 게시글 상세 화면에서 보여주고, 목록에서는 검색(`PostSearch`)에만 쓴다.

그림자는 떠 있거나 고정된 요소에만 쓴다 — sticky 툴바, EditorActions, FAB, 모달, 드롭다운.

### 홈

- 홈은 시각적 제목이나 포스터 없이 최신 뉴스 → 최신 글 순서로 바로 시작한다 — 문서 아웃라인용 `sr-only` h1만 둔다

### 입력 필드

`ui/Input`이 단일 출처다. default variant의 형태는 아래와 같으며, 포커스되면 테두리와 1px 링이 `ring` 색으로 바뀐다. 테두리 없이 큰 글씨로 사용하는 입력란(글 제목, 검색어, 태그)은 `variant="bare"`를 사용하고 글꼴만 `className`으로 지정한다. 라벨과 도움말은 `ui/Field`로 연결한다.

```
bg-surface border border-border rounded-control px-3 h-10 text-sm   (sm: px-2 h-8)
focus:border-ring focus:ring-1 focus:ring-ring outline-none
```

키보드 포커스는 `globals.css`의 전역 규칙(`a:focus-visible, button:focus-visible` → `ring` 아웃라인 2px)이 담당한다.

### 태그/뱃지 (TagBadge)

- **단일 스타일**: `rounded-tag bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-text` — 컴팩트 스퀘어, 테두리 없음 (플랫 원칙). 글자 대비 4.8:1
- 게시글 기술 태그와 뉴스 소스 라벨은 같은 컴포넌트를 쓴다
- `tag` prop에 `#` 접두사가 없으면 자동으로 붙인다. 뉴스 소스 라벨은 `hash={false}`

### 스켈레톤 (Skeleton)

- **모든 로딩 스켈레톤은 `ui/Skeleton` 하나를 쓴다**: `animate-pulse rounded-tag bg-surface-muted`
- 크기·모양은 `className`으로 덮어쓴다 (`cn`이 tailwind-merge이므로 `rounded-full` 등으로 override 가능)
- 동적 너비 등 런타임 계산값에만 `style` prop을 쓴다

### 드롭다운 (DropdownMenu)

- Context 기반 합성 컴포넌트 패턴 (`DropdownMenu` + `DropdownMenu.Item`)
- **`trigger`는 render prop이다.** 전달받은 `onClick`/`aria-expanded`를 실제 버튼에 펼쳐야 한다. 래퍼로 감싸면 접근성 트리에 버튼이 두 개로 잡힌다

```tsx
<DropdownMenu trigger={(props) => <Button variant="outline" {...props}>내보내기</Button>}>
```

- `DropdownMenu.Item`은 클릭하면 메뉴를 닫는다. 행/열 추가처럼 연속 조작이 자연스러운 경우에는 `closeOnClick={false}`
- 패널 안 커스텀 폼은 `DropdownMenu.useClose()`로 직접 닫는다 (툴바 테이블 삽입 폼)
- 외부 클릭(`mousedown`) 및 ESC 키를 감지해 자동으로 닫는다
- 열릴 때 `animate-pop-in`으로 나타나고, 열리는 방향(`direction`·`align`)에 맞춰 커지는 기준점(`origin-*`)을 정한다
- `align`: `'left' | 'right'`, `direction`: `'up' | 'down'`
- 사용처: `PostExportButtons`, 에디터 툴바 테이블 메뉴

## 간격

**요소 사이의 세로 간격에는 관계에 맞는 토큰을 쓴다.** 관계가 멀수록 큰 토큰을 쓴다. `mt-section`, `mb-block`, `gap-stack`, `p-panel`처럼 사용한다.

| 토큰 | 모바일 | `md` 이상 | 용도 | 예 |
|---|---|---|---|---|
| `section` | 48px | 64px | 페이지 내 큰 섹션 사이, 페이지 맨 아래 | 홈의 뉴스↔최신 글, 본문↔하단 버튼 줄, 빈 목록 높이 |
| `block` | 32px | 40px | 페이지 헤더↔본문, 글 헤더↔본문, 콘텐츠 덩어리 사이 | `PageHeader` 아래, 시리즈·목차 패널 아래, 페이지네이션 위, 푸터 위아래 |
| `group` | 24px | 24px | 같은 덩어리 안의 묶음 사이, 구분선 아래 | `SectionHeader`↔목록, 필터 칩↔목록, `BackLink` 아래, 태그 줄 위 |
| `stack` | 16px | 16px | 제목과 바로 이어지는 요소 사이 | 글 제목↔메타, 이전/다음 글 사이 |
| `tight` | 8px | 8px | 하나의 단위로 읽히는 줄 사이 | 페이지 제목↔설명, 다이얼로그 제목↔본문 |
| `panel` | 16px | 20px | 배경이 있는 영역의 안쪽 여백 | `CollapsiblePanel`, 모달, 뉴스 원문 박스 |
| `row` | 20px | 20px | 목록 행의 위아래 여백 | `PostCard` |
| `row-dense` | 12px | 12px | 제목이 한 줄인 촘촘한 목록 행 | `NewsCard` |

버튼 안쪽, 아이콘과 텍스트 사이, 칩 사이처럼 **컴포넌트 내부 간격**에만 Tailwind 숫자(`gap-2`, `px-3`)를 쓴다. 본문(`.prose`) 안의 간격은 글자 크기에 비례하는 `em` 값으로 `globals.css`에서 정의한다.

## 모서리

| 토큰 | 값 | 사용처 |
|---|---|---|
| `rounded-tag` | 6px | `TagBadge`, 인라인 코드, `Kbd`, 툴팁, 스켈레톤 기본값 |
| `rounded-control` | 8px | `Button`, 입력칸, 페이지 번호, 내비·메뉴·검색 결과 항목 |
| `rounded-surface` | 12px | 패널, 카드, 드롭다운, 토스트, 모달, 에디터·코드블록 프레임 |
| `rounded-full` | — | 필터 칩, 아바타, FAB, 원형 아이콘 버튼 |

## 그림자

| 토큰 | 사용처 |
|---|---|
| `shadow-raised` | 화면에 붙어 있으면서 살짝 떠 있는 요소 — 에디터 sticky 툴바, 편집 중인 다이어그램 블록 |
| `shadow-float` | 화면 위에 떠 있는 요소 — 드롭다운, 토스트, FAB, `EditorActions`, 태그 자동완성 |
| `shadow-overlay` | 화면을 덮는 요소 — 모달, 검색, 모바일 드로어. FAB hover 시 위로 떠오르는 그림자 |

## 모션

| 토큰 | 값 | 용도 |
|---|---|---|
| `duration-fast` | 120ms | 눌림처럼 짧은 피드백 |
| `--duration-base` | 200ms | 색·배경 전환. **기본값이므로 클래스를 쓰지 않는다** |
| `duration-slow` | 320ms | 패널·드로어·검색 열림, 위치 이동, 이미지 페이드 |
| `ease-standard` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | 기본 easing. **기본값이므로 클래스를 쓰지 않는다** |
| `ease-spring` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | 선택 표시가 이동할 때처럼 살짝 튕긴 뒤 멈추는 움직임 |

`transition-colors`만 쓰면 `--duration-base`와 `ease-standard`가 적용된다(`@theme`의 `--default-transition-*`). 모든 모션은 `prefers-reduced-motion` 설정을 따른다.

### 인터랙션 패턴

| 패턴 | 구현 | 사용처 |
|---|---|---|
| 눌림 | `active:not-disabled:scale-97`, 모션 최소화 설정에서는 비활성화한다 | 모든 `Button` |
| 슬라이딩 선택 표시 | `ActiveIndicator` + `useActiveIndicator`. `aria-current`가 지정된 항목 뒤로 `slow`·`spring`을 적용해 이동한다 | `NavLinks`(배경), `FilterChipGroup`(알약 배경), `TableOfContents`(왼쪽 막대) |
| 패널 진입 | `animate-pop-in`(투명도 + 96% 크기에서 시작), `origin-*`으로 열리는 기준점을 맞춘다 | `DropdownMenu`, `Modal` 본체 |
| 배경 진입 | `animate-fade-in` | `Modal` 배경 |
| 토스트 진입 | `animate-slide-in` | `ToastContainer` |
| 드로어 배경 진입 | `animate-fade-in` | `MobileHeader` 드로어 배경 |
| 링크 밑줄 | `link-text`(밑줄 색상 전환) | 본문 외부 텍스트 링크 |
| 읽기 진행률 | `.reading-progress`(scroll-driven animation) | 게시글 상세 `ReadingProgress` |
| 헤딩 앵커 | hover·포커스 시 `#` 앵커가 `opacity`로 나타남 | `PostContent` 헤딩 |
| 버튼 shimmer | `Button`의 `shimmer`(`.btn-shimmer`). 호버 시 세 겹의 그라데이션(배경 흐름, 역방향 띠, 움직이는 하이라이트)과 광택 효과가 서로 다른 주기로 움직인다. 띠 색상은 `shimmer-*` 토큰을 사용한다. | 아직 없음 (쇼룸 `/ui/button`에서 확인) |

- 선택 표시는 브라우저에서 위치를 측정한 뒤 렌더링된다. 초기 HTML에서는 활성 항목이 자체 배경을 사용하고, 표시 위치가 잡히면 컨테이너의 `data-indicator`를 기준으로 `in-data-[indicator]:bg-transparent`를 적용해 자체 배경을 끈다. 새 표시를 추가할 때도 이 두 단계를 지켜야 JS가 실행되기 전에 활성 상태가 사라지지 않는다
- 진입 애니메이션은 조건부 렌더링으로 마운트되는 요소이므로 keyframes로 처리한다. 닫힘 애니메이션은 없다
