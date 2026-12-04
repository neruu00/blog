/**
 * @file SpacingScale.tsx
 * @description 관계 기준 세로 간격 토큰. 막대 길이가 토큰 값이다.
 */

const TOKENS = [
  { token: 'section', className: 'w-section', value: '48 / 64px', usage: '페이지 안 섹션 사이' },
  {
    token: 'block',
    className: 'w-block',
    value: '32 / 40px',
    usage: '페이지 헤더와 본문, 글 헤더와 본문',
  },
  { token: 'group', className: 'w-group', value: '24px', usage: '섹션 제목과 목록, 구분선 아래' },
  { token: 'stack', className: 'w-stack', value: '16px', usage: '제목과 그 아래 메타·뱃지' },
  { token: 'tight', className: 'w-tight', value: '8px', usage: '제목과 한 줄 설명' },
  { token: 'panel', className: 'w-panel', value: '16 / 20px', usage: '배경이 있는 면의 안쪽 여백' },
  { token: 'row', className: 'w-row', value: '20px', usage: '목록 행 위아래' },
  {
    token: 'row-dense',
    className: 'w-row-dense',
    value: '12px',
    usage: '제목 한 줄짜리 촘촘한 목록 행',
  },
];

export default function SpacingScale() {
  return (
    <div className="w-full divide-y divide-divider">
      {TOKENS.map((item) => (
        <div key={item.token} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
          <span className="w-24 font-mono text-sm font-semibold text-fg">{item.token}</span>
          <span className={`h-3 rounded-tag bg-selected ${item.className}`} />
          <span className="text-xs text-fg-muted">{item.value}</span>
          <span className="text-xs text-fg-muted md:ml-auto">{item.usage}</span>
        </div>
      ))}
    </div>
  );
}
