# 에디터 (Tiptap)

> **스코프**: Tiptap 확장 구성과 각 확장의 동작, 에디터 상태 관리.
> 에디터 UI 색·스타일 값은 `design-system.md`의 "에디터 전용 스타일" 참조.

## 확장 구성

| 확장 | 용도 | 구현 방식 |
|---|---|---|
| StarterKit | 기본 서식 (bold, italic, list 등) | Tiptap 내장 (`codeBlock: false`, heading은 ShiftedHeading으로 대체) |
| **ShiftedHeading** | SEO 최적화 헤딩 (레벨 +1 시프트) | `Heading` 상속 + `# ` 입력 시 `h2` 파싱 |
| **CustomTable** | 테이블 (행/열 관리 및 삽입 폼) | `@tiptap/extension-table` TableKit 래핑 |
| **CustomCodeBlock** | Mac 스타일 코드 블록 + 구문 강조 | `CodeBlockLowlight` 상속 + React NodeView |
| **MermaidBlock** | 다이어그램 | Tiptap Node Extension + mermaid.js 렌더링 |
| **Image** | 이미지 삽입 | Supabase Storage 업로드 |
| **Superscript** / **Subscript** | 위/아래 첨자 | `@tiptap/extension-superscript` / `-subscript` |

## ShiftedHeading (SEO 헤딩 시프트)

- **원칙**: 페이지 내 `h1`은 게시글 제목 하나로 제한한다
- **동작**: 마크다운 문법·툴바 버튼 모두 내부적으로 레벨 +1
  - `# ` / H1 버튼 → `<h2>`, `## ` / H2 → `<h3>`, `### ` / H3 → `<h4>`
- **구현**: `Heading.extend`로 `addInputRules`, `addKeyboardShortcuts` 재정의
- **뷰어/TOC**: 상세 페이지와 TOC도 `h2~h4`를 기준으로 계층을 렌더링

## CustomTable

### 삽입

- 툴바의 테이블 아이콘을 클릭하면 행/열 개수 입력 폼 노출
- 커서가 테이블 내부에 있으면 삽입 폼 대신 관리 메뉴만 표시

### 행/열 관리 (컨텍스트 메뉴)

- 커서가 테이블 내부에 있을 때만 활성화되는 드롭다운
- 기능: 아래에 행 추가, 오른쪽에 열 추가, 행 삭제, 열 삭제, 모든 열 너비 같게, 테이블 삭제
- 스타일은 `globals.css`에 정의 — 값은 `design-system.md`의 "에디터 전용 스타일" 참조

## CustomCodeBlock

- `CustomCodeBlock.ts` — `CodeBlockLowlight` 상속 Extension
- `CodeBlockComponent.tsx` — React NodeView (Mac 스타일 헤더: 빨강/노랑/초록 트래픽 라이트)
- 언어 선택 드롭다운 (JS, TS, Java, HTML, CSS, JSON, Bash) + `lowlight` 구문 강조
- 마크다운 입력: 문단 맨 앞에서 ` ``` `(뒤에 언어 이름을 붙여도 된다) + Space/Enter를 입력하면 코드 블록이 된다 (Tiptap 기본 규칙)

## MermaidBlock

- `MermaidBlock.tsx` — Tiptap Node Extension 정의, 입력 규칙
- `MermaidComponent.tsx` — React NodeView (헤더, 코드/프리뷰)
- 마크다운 입력: 빈 문단에서 ` ```` `(백틱 4개) + Space/Enter를 입력하면 다이어그램 블록이 된다. 코드 블록 규칙은 네 번째 백틱에서 매치되지 않아 겹치지 않는다. 문단에 다른 글자가 있으면 바꾸지 않고, 문서 끝이면 블록 뒤에 빈 문단을 붙인다
- 에디터: 빈 코드로 삽입되며, Code/Preview 토글로 코드 편집 화면과 미리보기를 전환한다
  - 빈 블록이 선택되면(` ```` ` 입력 직후 등) 입력창으로 포커스를 옮겨 바로 코드를 쓸 수 있다
  - 입력창은 코드 블록처럼 헤더 바로 아래에 붙인다. 포커스되어도 테두리는 표시하지 않고 캐럿만 보인다
  - 블록 안을 클릭하면 어디서든 입력창에 포커스가 간다. 미리보기 상태라면 코드 보기로 돌아간다(버튼·링크 클릭 제외)
  - 헤더의 `Mermaid`를 누르면 입력한 코드 유형에 맞는 Mermaid 문법 문서가 새 탭에서 열린다
- 뷰어: 편집 UI 숨김, SVG 결과물만 렌더링

## 파일 구성

- **공용 (에디터·읽기 화면)**: `ShiftedHeading`, `CustomTable`, `MermaidBlockSchema`는 스키마만 정의한다. `content/CodeBlockFrame`(Mac 스타일 프레임)과 `content/MermaidDiagram`(코드 → SVG)은 컴포넌트를 공유한다
- **에디터 전용**: `CustomCodeBlock`, `CustomImage`, `MermaidBlock`은 React NodeView를 붙인다
- **읽기 화면 전용**: `post/PostContent.tsx`(`@tiptap/static-renderer`로 서버에서 JSON → React), `content/StaticCodeBlock.tsx`(서버에서 highlight.js로 구문 강조. 뉴스 본문에서도 쓴다)

**스키마/노드뷰 분리 원칙**: 서버 렌더러는 스키마만 필요하다. 노드뷰가 붙은 확장(`MermaidBlock`, `CustomCodeBlock`, `CustomImage`)을 서버에서 import하면 mermaid·`@tiptap/react`가 서버 번들에 포함된다. 그래서 `MermaidBlockSchema`처럼 **정의만 담은 파일을 두고, 에디터 쪽에서 `.extend({ addNodeView })`로 노드뷰를 붙인다.** 코드블록·이미지는 StarterKit/기본 Image의 스키마와 같아 별도 파일이 필요 없었다.

> ⚠️ **이 분리는 서버 번들만 막는다.** `PostContent`는 클라이언트 컴포넌트 `MermaidDiagram`을 import하므로, 그 파일에서 mermaid를 정적 import하면 읽기 페이지의 클라이언트 번들에 mermaid + d3 + dompurify가 들어간다. 그래서 `MermaidDiagram`은 `import('mermaid')`로 지연 로드하고 `initialize`도 그 안에서 한 번만 실행한다.

**다이어그램 렌더 시점**: `MermaidDiagram`은 `useInViewOnce(rootMargin: '200px 0px')`로 **뷰포트에 가까워졌을 때만** 그린다. 로드 시점에 모두 그리면 메인 스레드를 오래 붙잡는다. 에디터 미리보기도 같은 컴포넌트를 쓰는데, `MermaidComponent`가 편집/미리보기를 **조건부 마운트**(CSS로 숨기지 않음)하므로 미리보기로 전환하는 순간 화면 안에 있어 바로 그려진다.

> ⚠️ **에디터에 확장을 추가하면 `PostContent.tsx`의 `POST_SCHEMA`에도 추가하라.** 스키마에 없는 노드 타입이 저장된 JSON에 있으면 정적 렌더링이 실패한다.

## 툴바 (Toolbar.tsx)

| 기능 | 동작 |
|---|---|
| H1 / H2 / H3 | ShiftedHeading (H1 클릭 시 실제 h2 생성) |
| Bold / Italic / Strike | 텍스트 서식 |
| Table | 삽입 폼(테이블 밖) / 행·열 관리 메뉴(테이블 안) |
| Image | 이미지 업로드 (Supabase Storage) |
| Diagram | Mermaid 블록 삽입 |

- 모든 버튼은 `Toolbar.tsx`의 `ToolbarButton`으로 렌더링한다. `label`은 `Tooltip`(마우스·키보드)과 `aria-label`(스크린 리더)에서 함께 사용한다. 브라우저 기본 툴팁과 겹치지 않도록 `title`은 사용하지 않는다
- 툴바가 화면 상단에 sticky로 고정돼도 잘리지 않도록 툴팁은 버튼 아래(`position="bottom"`)에 표시한다
- 모바일(`md` 미만)에서는 버튼 사이의 구분선을 숨겨 툴바 줄 수를 줄인다(375px 기준 두 줄). 표 메뉴(`DropdownMenu`)는 `absolute`로 열리므로 툴바에 가로 스크롤(`overflow-x-auto`)을 적용하면 메뉴가 잘린다
- 제목 입력란에는 읽기 화면의 제목과 같은 `page-title` 유틸리티를 쓴다. 옆의 시리즈 버튼(`SeriesButton`)도 같은 크기(`text-2xl md:text-3xl`)로 맞춘다

## EditorActions (작성/수정 페이지 전용)

오른쪽 아래에 고정된 플로팅 아이콘 버튼 묶음 (`fixed right-float bottom-float`, 세로 스택).

| 순서 | 버튼 | 아이콘 | 스타일 |
|---|---|---|---|
| 위 | 뒤로가기 | `ArrowLeft` | `outline`, 48px |
| 가운데 | 임시저장 | `Save` | `outline`, 48px |
| 아래 | 게시하기 / 수정하기 | `Send` / `Check` | `primary`, `size-fab`(56px) |

- **위→아래 순서가 곧 탭 순서**이고, 주 액션(제출)이 가장 아래에 있으며 가장 크다
- 제출 중에는 모두 disabled 처리하고, 제출 버튼에만 `Loader2` 스피너 표시
- 아이콘 전용이므로 **`Tooltip`(마우스·키보드) + `aria-label`(스크린리더)을 각각** 준다 — 터치 기기에는 툴팁이 뜨지 않는다
- 떠 있는 요소이므로 그림자를 쓴다 (`shadow-float` → hover `shadow-overlay` + `-translate-y-1`)
- 제출 버튼은 `type="submit"`이므로 **`PostEditor`의 `<form>` 안에 있어야 한다**
- 인쇄할 때 숨김: `globals.css`의 `@media print`가 `[data-editor-actions]`를 잡는다

`(blog)` 레이아웃의 `FloatingActionButton`은 `(protected)` 그룹에 렌더링되지 않으므로 작성/수정 페이지에서 겹치지 않는다.

'내보내기'와 '삭제'는 상세 페이지(`posts/[id]/page.tsx`)에 있다 — 에디터 액션이 아니다.

## Export (`src/lib/export.ts`)

Markdown만 지원: JSONContent → Markdown 재귀 변환 + `Blob` 다운로드.

## 상태 관리

에디터 상태와 로직은 `PostEditor`에서 분리해 스토어와 훅으로 관리한다.

- **`useEditorStore` (Zustand)** — 제목, 본문, 태그, 제출 상태(`isSubmitting`) 전역 관리
- **`useDraft` (Hook)** — 로컬 스토리지 임시 저장(Autosave)·불러오기
- **`usePostSubmit` (Hook)** — 유효성 검사 + 서버 액션 호출
- **`PostEditor.tsx`** — 위 스토어·훅을 조합하는 Shell
