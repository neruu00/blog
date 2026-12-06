/**
 * @file registry.ts
 * @description /ui 쇼룸의 목록. 왼쪽 메뉴, 페이지 생성, 소개 페이지의 표가 모두 이 배열에서 나온다.
 *              항목을 추가하면 examples.ts에 예시도 함께 등록한다.
 */

export type UiGroup = 'foundations' | 'primitives';

export interface UiPropDoc {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface UiEntry {
  slug: string;
  name: string;
  group: UiGroup;
  description: string;
  /** 컴포넌트 소스 경로. "쓰는 곳"을 이 파일을 import하는 곳으로 찾는다. 기초 페이지에는 없다 */
  source?: string;
  props?: UiPropDoc[];
  rules?: { do: string[]; dont: string[] };
}

export const UI_GROUPS: { id: UiGroup; label: string }[] = [
  { id: 'foundations', label: '기초' },
  { id: 'primitives', label: '프리미티브' },
];

export const UI_ENTRIES: UiEntry[] = [
  {
    slug: 'colors',
    name: '색',
    group: 'foundations',
    description:
      '컴포넌트는 팔레트 이름 대신 시맨틱 토큰만 쓴다. 강조색은 blue, 바탕 회색은 slate다.',
  },
  {
    slug: 'typography',
    name: '타이포그래피',
    group: 'foundations',
    description: 'Pretendard 하나로 쓴다. 이탤릭은 쓰지 않는다.',
  },
  {
    slug: 'spacing',
    name: '간격',
    group: 'foundations',
    description: '세로 간격은 요소 사이의 관계로 고른다. 관계가 멀수록 큰 토큰을 쓴다.',
  },
  {
    slug: 'radius-shadow',
    name: '모서리 · 그림자',
    group: 'foundations',
    description: '모서리는 세 단계, 그림자는 실제로 떠 있는 요소에만 세 단계로 쓴다.',
  },
  {
    slug: 'motion',
    name: '모션',
    group: 'foundations',
    description:
      '움직임은 사용자 행동에 대한 피드백으로만 쓴다. 모든 모션은 모션 최소화 설정을 따른다.',
  },
  {
    slug: 'button',
    name: 'Button',
    group: 'primitives',
    description: '모든 버튼의 단일 출처. href를 주면 next/link로 렌더링한다.',
    source: 'src/components/ui/Button.tsx',
    props: [
      {
        name: 'variant',
        type: "'primary' | 'outline' | 'ghost' | 'destructive'",
        default: "'primary'",
        description: '모양',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'icon'",
        default: "'md'",
        description: '크기. icon은 정사각형',
      },
      { name: 'href', type: 'string', description: '주면 링크로 렌더링한다' },
      { name: 'aria-pressed', type: 'boolean', description: 'ghost 토글의 눌림 상태' },
      {
        name: 'shimmer',
        type: 'boolean',
        default: 'false',
        description: '호버하는 동안 그라데이션 세 겹과 광택이 흐른다',
      },
    ],
    rules: {
      do: ['토글은 aria-pressed로 표현한다', '아이콘만 있는 버튼에는 aria-label을 준다'],
      dont: [
        '페이지 안에서 버튼 스타일을 className으로 다시 만들지 않는다',
        'cursor-pointer를 붙이지 않는다',
      ],
    },
  },
  {
    slug: 'input',
    name: 'Input',
    group: 'primitives',
    description:
      '한 줄 입력칸의 단일 출처. default는 테두리 있는 입력칸, bare는 테두리 없이 글꼴을 물려받는 입력칸이다.',
    source: 'src/components/ui/Input.tsx',
    props: [
      { name: 'variant', type: "'default' | 'bare'", default: "'default'", description: '모양' },
      {
        name: 'inputSize',
        type: "'sm' | 'md'",
        default: "'md'",
        description: 'default의 높이. bare는 className으로 정한다',
      },
      {
        name: 'onEnter',
        type: '(event) => void',
        description: 'Enter를 누르면 호출한다. 한글 조합 중의 Enter는 무시하고 폼 제출은 막는다',
      },
    ],
    rules: {
      do: [
        'Enter 처리는 onKeyDown 대신 onEnter로 받는다',
        '라벨이 화면에 없으면 aria-label을 준다',
      ],
      dont: [
        '원시 <input>에 테두리·포커스 스타일을 다시 만들지 않는다',
        '포커스 테두리에 accent를 쓰지 않는다(ring 토큰)',
      ],
    },
  },
  {
    slug: 'field',
    name: 'Field',
    group: 'primitives',
    description:
      '라벨 + 입력칸 + 도움말 묶음. 안의 Input은 라벨의 htmlFor와 도움말의 id에 자동으로 연결된다.',
    source: 'src/components/ui/Field.tsx',
    props: [
      { name: 'label', type: 'ReactNode', description: '입력칸 이름' },
      { name: 'hint', type: 'ReactNode', description: '입력칸 아래 안내 문구' },
      {
        name: 'size',
        type: "'sm' | 'md'",
        default: "'md'",
        description: 'sm은 메뉴 안의 작은 폼처럼 라벨을 작게 쓴다',
      },
    ],
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    group: 'primitives',
    description: '단축키 표시. 검색 버튼의 ⌘K와 검색 창 아래 키 안내가 쓴다.',
    source: 'src/components/ui/Kbd.tsx',
  },
  {
    slug: 'separator',
    name: 'Separator',
    group: 'primitives',
    description: '구분선. 가로선은 divider, 세로선은 버튼 사이에서 보이도록 border 색을 쓴다.',
    source: 'src/components/ui/Separator.tsx',
    props: [
      {
        name: 'orientation',
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: '방향',
      },
      {
        name: 'decorative',
        type: 'boolean',
        default: 'true',
        description: 'false면 스크린 리더에 separator로 알린다',
      },
    ],
  },
  {
    slug: 'badge',
    name: 'TagBadge',
    group: 'primitives',
    description: '게시글 태그와 뉴스 소스 라벨이 함께 쓰는 뱃지. 테두리 없이 옅은 배경만 쓴다.',
    source: 'src/components/ui/TagBadge.tsx',
    props: [
      { name: 'tag', type: 'string', description: '표시할 글자' },
      { name: 'hash', type: 'boolean', default: 'true', description: '앞에 #을 붙일지' },
    ],
  },
  {
    slug: 'chip',
    name: 'FilterChip',
    group: 'primitives',
    description:
      '필터 탭 알약. FilterChipGroup 안에 두면 선택 표시가 활성 칩으로 미끄러져 이동한다.',
    source: 'src/components/ui/FilterChip.tsx',
    props: [
      { name: 'href', type: 'string', description: '필터를 적용한 주소' },
      { name: 'active', type: 'boolean', description: '선택 상태. aria-current="page"가 붙는다' },
    ],
    rules: {
      do: ['여러 칩은 FilterChipGroup으로 감싸고 label을 준다'],
      dont: ['필터 상태를 전역 상태로 만들지 않는다. searchParams로 둔다'],
    },
  },
  {
    slug: 'dropdown-menu',
    name: 'DropdownMenu',
    group: 'primitives',
    description: '트리거와 패널로 이뤄진 메뉴. 바깥을 누르거나 ESC를 누르면 닫힌다.',
    source: 'src/components/ui/DropdownMenu.tsx',
    props: [
      {
        name: 'trigger',
        type: '(props) => ReactNode',
        description: '받은 props를 실제 버튼에 펼쳐야 열림 상태가 접근성 트리에 올라간다',
      },
      { name: 'align', type: "'left' | 'right'", default: "'right'", description: '패널 정렬' },
      {
        name: 'direction',
        type: "'up' | 'down'",
        default: "'down'",
        description: '패널이 열리는 방향',
      },
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    group: 'primitives',
    description:
      '마우스를 올리거나 키보드로 포커스하면 짧은 설명을 보여 준다. 터치 기기에서는 뜨지 않는다.',
    source: 'src/components/ui/Tooltip.tsx',
    props: [
      { name: 'text', type: 'string', description: '설명 문구' },
      {
        name: 'position',
        type: "'top' | 'bottom' | 'left' | 'right'",
        default: "'top'",
        description: '표시 위치',
      },
    ],
    rules: {
      do: ['아이콘 버튼에는 Tooltip과 aria-label을 둘 다 준다'],
      dont: ['꼭 읽어야 하는 정보를 툴팁에만 두지 않는다'],
    },
  },
  {
    slug: 'toast',
    name: 'Toast',
    group: 'primitives',
    description: 'useToastStore의 addToast로 띄운다. 3초 뒤 저절로 사라진다.',
    source: 'src/components/ui/ToastContainer.tsx',
  },
  {
    slug: 'modal',
    name: 'Modal',
    group: 'primitives',
    description:
      'useModalStore의 open에 내용을 넘겨 띄운다. 확인 창은 ConfirmDialog를 넣는다. T-410 ②단계에서 네이티브 dialog 기반 Dialog로 바뀐다.',
    source: 'src/components/ui/Modal.tsx',
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    group: 'primitives',
    description: '들어올 내용의 모양을 미리 그릴 수 있을 때 쓰는 로딩 자리.',
    source: 'src/components/ui/Skeleton.tsx',
    rules: {
      do: ['실제 내용과 같은 크기로 그려 자리가 밀리지 않게 한다'],
      dont: ['모양을 알 수 없으면 Skeleton 대신 Spinner를 쓴다'],
    },
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    group: 'primitives',
    description: '자리는 잡혔고 기다림만 알리면 될 때 쓰는 회전 표시.',
    source: 'src/components/ui/Spinner.tsx',
    props: [
      { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '크기' },
      {
        name: 'label',
        type: 'string',
        default: "'불러오는 중'",
        description: '스크린 리더가 읽을 문구',
      },
    ],
  },
  {
    slug: 'active-indicator',
    name: 'ActiveIndicator',
    group: 'primitives',
    description:
      '선택된 항목 뒤로 미끄러져 이동하는 표시. useActiveIndicator의 ref를 컨테이너에 걸면 aria-current가 붙은 항목을 따라간다.',
    source: 'src/components/ui/ActiveIndicator.tsx',
    props: [
      { name: 'rect', type: 'IndicatorRect | null', description: 'useActiveIndicator가 잰 위치' },
      {
        name: 'axis',
        type: "'both' | 'y'",
        default: "'both'",
        description: 'y면 세로 위치와 높이만 따른다',
      },
    ],
    rules: {
      do: ['표시가 잡히기 전(첫 HTML)에는 활성 항목이 자기 배경을 쓰게 한다'],
      dont: ['선택 상태를 aria-current 없이 클래스로만 표현하지 않는다'],
    },
  },
];

export function getEntry(slug: string) {
  return UI_ENTRIES.find((entry) => entry.slug === slug);
}
