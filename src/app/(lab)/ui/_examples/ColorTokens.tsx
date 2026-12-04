/**
 * @file ColorTokens.tsx
 * @description 시맨틱 색 토큰 견본. 값을 바꿀 때는 globals.css의 @theme inline만 고친다.
 */

interface Swatch {
  token: string;
  className: string;
  value: string;
  usage: string;
}

const GROUPS: { title: string; swatches: Swatch[] }[] = [
  {
    title: '강조색',
    swatches: [
      {
        token: 'accent',
        className: 'bg-accent',
        value: 'blue-600',
        usage: '주 버튼 배경, 활성 막대',
      },
      {
        token: 'accent-hover',
        className: 'bg-accent-hover',
        value: 'blue-700',
        usage: '주 버튼 hover',
      },
      {
        token: 'accent-soft',
        className: 'bg-accent-soft',
        value: 'blue-50',
        usage: '뱃지, 인용 배경',
      },
      {
        token: 'selected',
        className: 'bg-selected',
        value: 'blue-100',
        usage: '선택된 칩·페이지·토글',
      },
      { token: 'ring', className: 'bg-ring', value: 'blue-500', usage: '포커스 테두리' },
    ],
  },
  {
    title: '바탕',
    swatches: [
      { token: 'surface', className: 'bg-surface', value: 'white', usage: '기본 바탕' },
      {
        token: 'surface-alt',
        className: 'bg-surface-alt',
        value: 'slate-50',
        usage: '행 hover, 표 머리',
      },
      {
        token: 'surface-muted',
        className: 'bg-surface-muted',
        value: 'slate-100',
        usage: '인라인 코드, 스켈레톤',
      },
      {
        token: 'surface-disabled',
        className: 'bg-surface-disabled',
        value: 'slate-300',
        usage: '비활성 버튼',
      },
      { token: 'inverse', className: 'bg-inverse', value: 'slate-900', usage: '툴팁' },
    ],
  },
  {
    title: '선',
    swatches: [
      { token: 'border', className: 'bg-border', value: 'slate-200', usage: '카드·입력칸 경계' },
      { token: 'divider', className: 'bg-divider', value: 'slate-100', usage: '구분선' },
    ],
  },
];

const TEXT_TOKENS = [
  { token: 'fg', className: 'text-fg', value: 'slate-900', usage: '제목, 본문' },
  {
    token: 'fg-body',
    className: 'text-fg-body',
    value: 'slate-700',
    usage: '색 있는 배경 위 보조 글자',
  },
  { token: 'fg-muted', className: 'text-fg-muted', value: 'slate-500', usage: '날짜, 메타 정보' },
  {
    token: 'fg-subtle',
    className: 'text-fg-subtle',
    value: 'slate-400',
    usage: '장식용. 읽을 글자에 쓰지 않는다',
  },
  {
    token: 'accent-text',
    className: 'text-accent-text',
    value: 'blue-600',
    usage: '링크, 강조 글자',
  },
  {
    token: 'selected-text',
    className: 'text-selected-text',
    value: 'blue-700',
    usage: 'selected 배경 위 글자',
  },
];

export default function ColorTokens() {
  return (
    <div className="flex w-full flex-col gap-block">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <h3 className="mb-stack text-sm font-semibold text-fg">{group.title}</h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {group.swatches.map((swatch) => (
              <div
                key={swatch.token}
                className="overflow-hidden rounded-surface border border-border"
              >
                <div className={`h-16 ${swatch.className}`} />
                <div className="p-3">
                  <p className="font-mono text-sm font-semibold text-fg">{swatch.token}</p>
                  <p className="text-xs text-fg-muted">{swatch.value}</p>
                  <p className="mt-1 text-xs text-fg-muted">{swatch.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div>
        <h3 className="mb-stack text-sm font-semibold text-fg">글자</h3>
        <div className="divide-y divide-divider rounded-surface border border-border">
          {TEXT_TOKENS.map((item) => (
            <div
              key={item.token}
              className="flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3"
            >
              <span className={`w-28 text-lg font-semibold ${item.className}`}>가나다 Aa</span>
              <span className="font-mono text-sm text-fg">{item.token}</span>
              <span className="text-xs text-fg-muted">{item.value}</span>
              <span className="text-xs text-fg-muted md:ml-auto">{item.usage}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
